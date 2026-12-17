import express from 'express';
import type { Request, Response } from 'express';
import type { AIProviderId, HairstyleGender, HairstyleModel } from './types.ts';
import {
  checkRateLimit,
  hashPassword,
  issueAdminToken,
  requireAdminAuth,
  extractBearerToken,
  verifyAdminToken,
  verifyEnvAdminPassword,
  verifyPasswordHash,
} from './auth/adminAuth.ts';
import {
  clearCloudflareCredentials,
  getModelsForSalonFromState,
  getPersistenceSummary,
  loadSimulatorState,
  maskSecret,
  resolveCloudflareCredentials,
  saveProviderTestResult,
  saveSimulatorState,
  toPublicModel,
  updateCloudflareCredentials,
} from './store/simulatorStore.ts';
import { getAIAdapter, listAIAdapters } from './ai/cloudflareFluxAdapter.ts';

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req.ip || 'local';
}

function validateSafeImageInput(val: unknown): val is string {
  if (typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/')) {
    return /^data:image\/(?:jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=\s]+$/i.test(trimmed) &&
      trimmed.length <= 8_500_000;
  }
  if (trimmed.startsWith('/src/assets/images/') || trimmed.startsWith('/hairstyles/')) {
    return !trimmed.includes('..');
  }
  return false;
}

export function createApiRouter() {
  const router = express.Router();

  router.use(express.json({ limit: '10mb' }));

  // Health endpoint
  router.get('/health', async (_req: Request, res: Response) => {
    const state = await loadSimulatorState();
    const creds = await resolveCloudflareCredentials(state);
    res.json({
      ok: true,
      activeProvider: state.activeProvider,
      aiConfigured: Boolean(creds.accountId && creds.apiToken),
      persistence: getPersistenceSummary(),
    });
  });

  // Public customer endpoint: active hairstyle models + salon mapping (NO prompts or secrets!)
  router.get('/simulator/catalog', async (req: Request, res: Response) => {
    try {
      const state = await loadSimulatorState();
      const salonId = typeof req.query.salonId === 'string' ? req.query.salonId.trim() : '';
      const genderParam =
        req.query.gender === 'women' || req.query.gender === 'men' || req.query.gender === 'both'
          ? req.query.gender
          : 'women';
      const creds = await resolveCloudflareCredentials(state);

      if (salonId) {
        const models = getModelsForSalonFromState(state, salonId, genderParam, true).map(
          toPublicModel
        );
        res.json({
          salonId,
          models,
          aiReady: Boolean(creds.accountId && creds.apiToken),
          activeProvider: state.activeProvider,
        });
        return;
      }

      res.json({
        models: state.models.filter((m) => m.active).map(toPublicModel),
        salonModelMap: state.salonModelMap,
        aiReady: Boolean(creds.accountId && creds.apiToken),
        activeProvider: state.activeProvider,
      });
    } catch {
      res.status(500).json({ error: 'خطا در دریافت کاتالوگ مدل‌های مو از سرور.' });
    }
  });

  // Public customer endpoint: run real AI hairstyle generation
  router.post('/simulator/generate', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`gen:${ip}`, 20, 10 * 60 * 1000)) {
      res.status(429).json({
        error: 'تعداد درخواست‌های شبیه‌سازی شما در دقایق اخیر زیاد بوده است. لطفاً کمی بعد تلاش کنید.',
      });
      return;
    }

    try {
      const { salonId, salonGender, modelId, customerImageDataUrl } = req.body || {};

      if (typeof salonId !== 'string' || !salonId.trim()) {
        res.status(400).json({ error: 'شناسه سالن انتخابی نامعتبر است.' });
        return;
      }
      if (typeof modelId !== 'string' || !modelId.trim()) {
        res.status(400).json({ error: 'مدل موی انتخاب‌شده نامعتبر است.' });
        return;
      }
      if (
        typeof customerImageDataUrl !== 'string' ||
        !/^data:image\/(?:jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=\s]+$/i.test(
          customerImageDataUrl.trim()
        )
      ) {
        res.status(400).json({
          error: 'فرمت تصویر چهره معتبر نیست. لطفاً یک تصویر JPG، PNG یا WebP انتخاب کنید.',
        });
        return;
      }

      const state = await loadSimulatorState();
      const targetModel = state.models.find((m) => m.id === modelId.trim());

      if (!targetModel) {
        res.status(404).json({ error: 'مدل موی انتخاب‌شده در سامانه یافت نشد.' });
        return;
      }
      if (!targetModel.active) {
        res.status(400).json({ error: 'مدل موی انتخاب‌شده در حال حاضر غیرفعال است.' });
        return;
      }

      const resolvedGender =
        salonGender === 'women' || salonGender === 'men' || salonGender === 'both'
          ? salonGender
          : targetModel.gender;

      const salonModels = getModelsForSalonFromState(state, salonId.trim(), resolvedGender, true);
      if (!salonModels.some((m) => m.id === targetModel.id)) {
        res.status(400).json({
          error: 'این مدل مو برای آرایشگاه انتخاب‌شده فعال یا متصل نیست.',
        });
        return;
      }

      if (!targetModel.prompt || targetModel.prompt.trim().length < 10) {
        res.status(422).json({
          error: 'برای این مدل مو هنوز Prompt اختصاصی معتبر ثبت نشده است.',
        });
        return;
      }

      const creds = await resolveCloudflareCredentials(state);
      if (!creds.accountId || !creds.apiToken) {
        res.status(503).json({
          error:
            'سرویس هوش مصنوعی شبیه‌ساز هنوز در پنل مدیریت پیکربندی نشده است (نبود API Key یا Account ID کلادفلر).',
        });
        return;
      }

      const adapter = getAIAdapter(state.activeProvider);
      const output = await adapter.generateHairstyleEdit({
        accountId: creds.accountId,
        apiToken: creds.apiToken,
        customerImageDataUrl,
        referenceImagePathOrDataUrl: targetModel.sampleImages?.front,
        prompt: targetModel.prompt,
        modelName: targetModel.name,
        gender: targetModel.gender,
      });

      res.json({
        success: true,
        resultImageDataUrl: output.imageDataUrl,
        modelId: targetModel.id,
        modelName: targetModel.name,
        providerId: output.providerId,
        modelSlug: output.modelSlug,
        usedReferenceImage: output.usedReferenceImage,
      });
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'خطای غیرمنتظره در پردازش هوش مصنوعی رخ داد.';
      res.status(502).json({ error: message });
    }
  });

  // ---------------- Admin Authentication ----------------
  router.get('/admin/auth/status', async (req: Request, res: Response) => {
    const state = await loadSimulatorState();
    const envPassword = process.env.ADMIN_PASSWORD?.trim();
    const hasConfiguredAuth = Boolean(envPassword || state.adminPasswordHash);
    const token = extractBearerToken(req.headers.authorization);
    const authenticated = verifyAdminToken(token);

    res.json({
      authenticated,
      needsSetup: !hasConfiguredAuth,
      authSource: envPassword ? 'env' : state.adminPasswordHash ? 'saved-hash' : 'unset',
    });
  });

  router.post('/admin/auth/setup', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`setup:${ip}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'تعداد تلاش بیش از حد مجاز است. لطفاً چند دقیقه صبر کنید.' });
      return;
    }

    const envPassword = process.env.ADMIN_PASSWORD?.trim();
    const state = await loadSimulatorState();
    if (envPassword || state.adminPasswordHash) {
      res.status(409).json({
        error: 'رمز عبور مدیریت قبلاً تنظیم شده است. لطفاً با رمز عبور وارد شوید.',
      });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8) {
      res.status(400).json({ error: 'رمز عبور مدیر باید حداقل ۸ کاراکتر باشد.' });
      return;
    }

    state.adminPasswordHash = hashPassword(password);
    await saveSimulatorState(state);

    const session = issueAdminToken();
    res.json({
      success: true,
      token: session.token,
      expiresAt: session.expiresAt,
    });
  });

  router.post('/admin/auth/login', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`login:${ip}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'تعداد تلاش ناموفق زیاد است. لطفاً ۱۵ دقیقه صبر کنید.' });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      res.status(400).json({ error: 'لطفاً رمز عبور مدیریت را وارد کنید.' });
      return;
    }

    const envPassword = process.env.ADMIN_PASSWORD?.trim();
    const state = await loadSimulatorState();

    if (!envPassword && !state.adminPasswordHash) {
      res.status(400).json({
        error: 'ابتدا باید رمز عبور اولیه مدیر را در فرم راه‌اندازی تعیین کنید.',
      });
      return;
    }

    let valid = false;
    if (envPassword) {
      valid = verifyEnvAdminPassword(password, envPassword);
    } else if (state.adminPasswordHash) {
      valid = verifyPasswordHash(password, state.adminPasswordHash);
    }

    if (!valid) {
      res.status(401).json({ error: 'رمز عبور مدیریت اشتباه است.' });
      return;
    }

    const session = issueAdminToken();
    res.json({
      success: true,
      token: session.token,
      expiresAt: session.expiresAt,
    });
  });

  router.post('/admin/auth/logout', (_req: Request, res: Response) => {
    res.json({ success: true });
  });

  // ---------------- Protected Admin Endpoints ----------------
  router.get('/admin/dashboard', requireAdminAuth, async (_req: Request, res: Response) => {
    try {
      const state = await loadSimulatorState();
      const creds = await resolveCloudflareCredentials(state);
      const cfStatus = state.providerStatus['cloudflare-flux-2-klein-4b'] || {};

      const providers = listAIAdapters().map((adapter) => ({
        id: adapter.id,
        name: adapter.name,
        modelSlug: adapter.modelSlug,
        description: adapter.description,
        supportsReferenceImage: adapter.supportsReferenceImage,
        configured: Boolean(creds.accountId && creds.apiToken),
        source: creds.source,
        maskedApiKey: maskSecret(creds.apiToken),
        maskedAccountId: maskSecret(creds.accountId),
        lastTestedAt: cfStatus.lastTestedAt,
        lastTestOk: cfStatus.lastTestOk,
        lastTestMessage: cfStatus.lastTestMessage,
      }));

      res.json({
        activeProvider: state.activeProvider,
        providers,
        models: state.models,
        salonModelMap: state.salonModelMap,
        persistence: getPersistenceSummary(),
      });
    } catch {
      res.status(500).json({ error: 'خطا در بارگذاری اطلاعات پنل مدیریت شبیه‌ساز.' });
    }
  });

  router.put('/admin/provider/config', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const { activeProvider, accountId, apiToken, clearStoredKeys } = req.body || {};

      if (clearStoredKeys === true) {
        await clearCloudflareCredentials();
      } else {
        const providerId: AIProviderId =
          activeProvider === 'cloudflare-flux-2-klein-4b'
            ? activeProvider
            : 'cloudflare-flux-2-klein-4b';

        if (typeof accountId === 'string' && accountId.trim()) {
          if (!/^[a-zA-Z0-9_-]{16,64}$/.test(accountId.trim())) {
            res.status(400).json({
              error: 'فرمت Account ID کلادفلر معتبر نیست.',
            });
            return;
          }
        }

        await updateCloudflareCredentials({
          activeProvider: providerId,
          accountId: typeof accountId === 'string' ? accountId : undefined,
          apiToken: typeof apiToken === 'string' ? apiToken : undefined,
        });
      }

      const nextState = await loadSimulatorState();
      const creds = await resolveCloudflareCredentials(nextState);

      res.json({
        success: true,
        activeProvider: nextState.activeProvider,
        configured: Boolean(creds.accountId && creds.apiToken),
        source: creds.source,
        maskedApiKey: maskSecret(creds.apiToken),
        maskedAccountId: maskSecret(creds.accountId),
      });
    } catch {
      res.status(500).json({ error: 'خطا در ذخیره امن تنظیمات کلید و ارائه‌دهنده.' });
    }
  });

  router.post('/admin/provider/test', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const state = await loadSimulatorState();
      const storedCreds = await resolveCloudflareCredentials(state);

      const candidateAccountId =
        typeof req.body?.accountId === 'string' && req.body.accountId.trim()
          ? req.body.accountId.trim()
          : storedCreds.accountId;

      const candidateApiToken =
        typeof req.body?.apiToken === 'string' && req.body.apiToken.trim()
          ? req.body.apiToken.trim()
          : storedCreds.apiToken;

      if (!candidateAccountId || !candidateApiToken) {
        res.status(400).json({
          ok: false,
          message: 'برای تست اتصال، هر دو مقدار Account ID و API Token کلادفلر الزامی هستند.',
        });
        return;
      }

      const adapter = getAIAdapter(state.activeProvider);
      const result = await adapter.testConnection({
        accountId: candidateAccountId,
        apiToken: candidateApiToken,
      });

      await saveProviderTestResult(adapter.id, {
        lastTestedAt: new Date().toISOString(),
        lastTestOk: result.ok,
        lastTestMessage: result.message,
      });

      res.status(result.ok ? 200 : 400).json(result);
    } catch {
      res.status(500).json({
        ok: false,
        message: 'خطای داخلی هنگام تست اتصال به کلادفلر رخ داد.',
      });
    }
  });

  router.post('/admin/models', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const { name, gender, description, prompt, sampleImages, active, tags } = req.body || {};

      if (typeof name !== 'string' || name.trim().length < 2) {
        res.status(400).json({ error: 'نام مدل مو الزامی است.' });
        return;
      }
      const cleanGender: HairstyleGender = gender === 'men' ? 'men' : 'women';
      if (typeof prompt !== 'string' || prompt.trim().length < 10) {
        res.status(400).json({ error: 'Prompt اختصاصی مدل مو باید حداقل ۱۰ کاراکتر باشد.' });
        return;
      }
      if (!validateSafeImageInput(sampleImages?.front)) {
        res.status(400).json({ error: 'تصویر نمونه نمای روبه‌رو برای مدل الزامی و باید معتبر باشد.' });
        return;
      }

      const newModel: HairstyleModel = {
        id: `hs-${cleanGender === 'men' ? 'm' : 'w'}-${Date.now()}`,
        name: name.trim(),
        gender: cleanGender,
        description: typeof description === 'string' ? description.trim() : '',
        prompt: prompt.trim(),
        sampleImages: {
          front: sampleImages.front.trim(),
          threeQuarter: validateSafeImageInput(sampleImages?.threeQuarter)
            ? sampleImages.threeQuarter.trim()
            : undefined,
          side: validateSafeImageInput(sampleImages?.side)
            ? sampleImages.side.trim()
            : undefined,
        },
        active: active !== false,
        tags: Array.isArray(tags)
          ? tags.filter((t): t is string => typeof t === 'string' && t.trim().length > 0).slice(0, 6)
          : [],
        updatedAt: new Date().toISOString(),
      };

      const state = await loadSimulatorState();
      state.models.unshift(newModel);
      await saveSimulatorState(state);

      res.status(201).json({ success: true, model: newModel });
    } catch {
      res.status(500).json({ error: 'خطا در ایجاد مدل موی جدید.' });
    }
  });

  router.put('/admin/models/:id', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const modelId = req.params.id?.trim();
      const state = await loadSimulatorState();
      const idx = state.models.findIndex((m) => m.id === modelId);
      if (idx === -1) {
        res.status(404).json({ error: 'مدل مو مورد نظر یافت نشد.' });
        return;
      }

      const existing = state.models[idx];
      const body = req.body || {};

      const nextName = typeof body.name === 'string' ? body.name.trim() : existing.name;
      const nextPrompt = typeof body.prompt === 'string' ? body.prompt.trim() : existing.prompt;
      if (nextName.length < 2) {
        res.status(400).json({ error: 'نام مدل مو نمی‌تواند خالی باشد.' });
        return;
      }
      if (nextPrompt.length < 10) {
        res.status(400).json({ error: 'Prompt اختصاصی مدل مو باید حداقل ۱۰ کاراکتر باشد.' });
        return;
      }

      const nextSampleImages = {
        front: validateSafeImageInput(body.sampleImages?.front)
          ? body.sampleImages.front.trim()
          : existing.sampleImages.front,
        threeQuarter:
          body.sampleImages && 'threeQuarter' in body.sampleImages
            ? validateSafeImageInput(body.sampleImages.threeQuarter)
              ? body.sampleImages.threeQuarter.trim()
              : undefined
            : existing.sampleImages.threeQuarter,
        side:
          body.sampleImages && 'side' in body.sampleImages
            ? validateSafeImageInput(body.sampleImages.side)
              ? body.sampleImages.side.trim()
              : undefined
            : existing.sampleImages.side,
      };

      const updated: HairstyleModel = {
        ...existing,
        name: nextName,
        gender: body.gender === 'men' || body.gender === 'women' ? body.gender : existing.gender,
        description:
          typeof body.description === 'string' ? body.description.trim() : existing.description,
        prompt: nextPrompt,
        sampleImages: nextSampleImages,
        active: typeof body.active === 'boolean' ? body.active : existing.active,
        tags: Array.isArray(body.tags)
          ? body.tags
              .filter((t: unknown): t is string => typeof t === 'string' && t.trim().length > 0)
              .slice(0, 6)
          : existing.tags,
        updatedAt: new Date().toISOString(),
      };

      state.models[idx] = updated;
      await saveSimulatorState(state);

      res.json({ success: true, model: updated });
    } catch {
      res.status(500).json({ error: 'خطا در به‌روزرسانی مدل مو.' });
    }
  });

  router.delete('/admin/models/:id', requireAdminAuth, async (req: Request, res: Response) => {
    try {
      const modelId = req.params.id?.trim();
      const state = await loadSimulatorState();
      const before = state.models.length;
      state.models = state.models.filter((m) => m.id !== modelId);
      if (state.models.length === before) {
        res.status(404).json({ error: 'مدل مو مورد نظر یافت نشد.' });
        return;
      }

      for (const salonId of Object.keys(state.salonModelMap)) {
        state.salonModelMap[salonId] = state.salonModelMap[salonId].filter((id) => id !== modelId);
      }

      await saveSimulatorState(state);
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: 'خطا در حذف مدل مو.' });
    }
  });

  router.put(
    '/admin/salons/:salonId/models',
    requireAdminAuth,
    async (req: Request, res: Response) => {
      try {
        const salonId = req.params.salonId?.trim();
        const modelIds = req.body?.modelIds;
        if (!salonId || !Array.isArray(modelIds)) {
          res.status(400).json({ error: 'شناسه سالن و فهرست مدل‌ها معتبر نیست.' });
          return;
        }

        const state = await loadSimulatorState();
        const validIds = new Set(state.models.map((m) => m.id));
        const filtered = Array.from(
          new Set(
            modelIds.filter((id): id is string => typeof id === 'string' && validIds.has(id))
          )
        );

        state.salonModelMap[salonId] = filtered;
        await saveSimulatorState(state);

        res.json({ success: true, salonId, modelIds: filtered });
      } catch {
        res.status(500).json({ error: 'خطا در ذخیره مدل‌های متصل به آرایشگاه.' });
      }
    }
  );

  return router;
}
