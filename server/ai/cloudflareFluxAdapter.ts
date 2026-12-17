import fs from 'node:fs/promises';
import path from 'node:path';
import type {
  AIImageEditAdapter,
  AIImageEditInput,
  AIImageEditOutput,
  AIProviderId,
} from '../types.ts';

const ALLOWED_SRC_ASSETS_DIR = path.resolve(process.cwd(), 'src', 'assets', 'images');
const ALLOWED_PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const MAX_IMAGE_BYTES = 6 * 1024 * 1024; // 6 MB decoded

interface DecodedImage {
  buffer: Buffer;
  mime: 'image/jpeg' | 'image/png' | 'image/webp';
  ext: 'jpg' | 'png' | 'webp';
}

function parseDataUrlImage(dataUrl: string): DecodedImage | null {
  const match = /^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=\s]+)$/i.exec(
    dataUrl.trim()
  );
  if (!match) return null;
  const rawMime = match[1].toLowerCase();
  const base64Payload = match[2].replace(/\s+/g, '');
  const buffer = Buffer.from(base64Payload, 'base64');
  if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
    return null;
  }
  const mime = rawMime === 'image/jpg' ? 'image/jpeg' : (rawMime as DecodedImage['mime']);
  const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
  return { buffer, mime, ext };
}

async function resolveSafeLocalOrDataImage(source: string | undefined): Promise<DecodedImage | null> {
  if (!source || typeof source !== 'string') return null;
  const trimmed = source.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('data:image/')) {
    return parseDataUrlImage(trimmed);
  }

  // Strictly forbid remote HTTP/HTTPS URLs (prevents SSRF) and confine local paths to verified asset dirs
  if (!trimmed.startsWith('/')) return null;

  const rel = trimmed.replace(/^\/+/, '');
  const resolved = path.resolve(process.cwd(), rel);
  const inSrcAssets = resolved.startsWith(ALLOWED_SRC_ASSETS_DIR + path.sep);
  const inPublic = resolved.startsWith(ALLOWED_PUBLIC_DIR + path.sep);

  if (!inSrcAssets && !inPublic) {
    return null;
  }

  try {
    const fileBuf = await fs.readFile(resolved);
    if (fileBuf.length === 0 || fileBuf.length > MAX_IMAGE_BYTES) return null;
    const extLower = path.extname(resolved).toLowerCase();
    const mime: DecodedImage['mime'] =
      extLower === '.png'
        ? 'image/png'
        : extLower === '.webp'
          ? 'image/webp'
          : 'image/jpeg';
    const ext: DecodedImage['ext'] =
      mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
    return { buffer: fileBuf, mime, ext };
  } catch {
    return null;
  }
}

function validateAccountId(accountId: string): string | null {
  const trimmed = accountId.trim();
  if (!/^[a-zA-Z0-9_-]{16,64}$/.test(trimmed)) {
    return null;
  }
  return trimmed;
}

function buildIdentityPreservingHairPrompt(input: AIImageEditInput, hasReference: boolean): string {
  const referenceClause = hasReference
    ? 'Use the hairstyle shape, curl pattern, volume, length, parting, and texture from image 1 as the visual reference, and apply that exact hairstyle naturally onto the person in image 0.'
    : 'Apply the target hairstyle described below naturally onto the person in image 0.';

  const genderLabel = input.gender === 'men' ? 'male' : 'female';

  return [
    `Photorealistic salon hair edit on the ${genderLabel} portrait in image 0.`,
    referenceClause,
    `Target hairstyle (${input.modelName}): ${input.prompt.trim()}`,
    'STRICT INVARIANT IDENTITY & REALISM DIRECTIVE:',
    '- Change ONLY the hairstyle and hair state to match the selected style.',
    '- Preserve the exact same person from image 0: keep face identity, facial structure, eyes, eyebrows, nose, lips, skin tone, facial expression, apparent age, glasses/jewelry, clothing, lighting, and background as identical as possible to the original photo.',
    '- Do NOT make any other changes to the face, makeup, or appearance.',
    '- Maintain authentic individual hair strands, natural hairline, realistic hair volume and curl/wave geometry aligned naturally with the person head angle and posture, and strictly avoid any plastic, waxy, or over-processed look.',
  ].join(' ');
}

function mapCloudflareError(status: number, bodyText: string): string {
  let detail = '';
  try {
    const parsed = JSON.parse(bodyText);
    const firstErr = parsed?.errors?.[0]?.message || parsed?.error || parsed?.messages?.[0];
    if (typeof firstErr === 'string') detail = firstErr;
  } catch {
    // ignore non-JSON body
  }

  if (status === 401 || status === 403) {
    return 'احراز هویت Cloudflare Workers AI ناموفق بود. لطفاً API Token و Account ID و مجوز Workers AI را بررسی کنید.';
  }
  if (status === 404) {
    return 'مدل یا Account ID در Cloudflare یافت نشد. لطفاً شناسه حساب کلادفلر را بررسی کنید.';
  }
  if (status === 429) {
    return 'محدودیت نرخ درخواست (Rate Limit) یا سهمیه کلادفلر موقتاً تکمیل شده است. کمی بعد دوباره تلاش کنید.';
  }
  if (status === 400 || status === 422) {
    return detail
      ? `درخواست توسط مدل کلادفلر پذیرفته نشد: ${detail}`
      : 'فرمت یا ابعاد تصویر ورودی با الزامات مدل FLUX.2 Klein 4B سازگار نبود.';
  }
  return detail
    ? `خطا در سرویس هوش مصنوعی کلادفلر (${status}): ${detail}`
    : `خطای غیرمنتظره از سرور Cloudflare Workers AI (کد ${status}).`;
}

export class CloudflareFlux2KleinAdapter implements AIImageEditAdapter {
  readonly id: AIProviderId = 'cloudflare-flux-2-klein-4b';
  readonly name = 'Cloudflare Workers AI — FLUX.2 Klein 4B';
  readonly modelSlug = '@cf/black-forest-labs/flux-2-klein-4b';
  readonly description =
    'مدل رسمی ویرایش تصویر چندمرجعی کلادفلر با پشتیبانی هم‌زمان از تصویر چهره کاربر و تصویر مرجع مدل مو';
  readonly supportsReferenceImage = true;

  async testConnection(credentials: { accountId: string; apiToken: string }): Promise<{
    ok: boolean;
    message: string;
  }> {
    const safeAccountId = validateAccountId(credentials.accountId);
    if (!safeAccountId) {
      return {
        ok: false,
        message: 'فرمت Account ID کلادفلر معتبر نیست (باید شناسه ۱۶ تا ۶۴ کاراکتری بدون فاصله باشد).',
      };
    }

    const token = credentials.apiToken?.trim();
    if (!token || token.length < 16) {
      return {
        ok: false,
        message: 'API Token کلادفلر معتبر نیست یا وارد نشده است.',
      };
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    try {
      const url = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(safeAccountId)}/ai/models/search?search=flux-2-klein`;
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        signal: controller.signal,
      });

      const bodyText = await res.text();
      if (!res.ok) {
        return {
          ok: false,
          message: mapCloudflareError(res.status, bodyText),
        };
      }

      const parsed = JSON.parse(bodyText) as {
        success?: boolean;
        result?: Array<{ name?: string }>;
      };
      if (!parsed.success) {
        return {
          ok: false,
          message: 'کلادفلر وضعیت اتصال را ناموفق گزارش داد. دسترسی توکن به Workers AI را بررسی کنید.',
        };
      }

      const hasFlux = Array.isArray(parsed.result)
        ? parsed.result.some((m) => m?.name?.includes('flux-2-klein-4b'))
        : false;

      return {
        ok: true,
        message: hasFlux
          ? 'اتصال با Cloudflare Workers AI برقرار است و دسترسی به مدل @cf/black-forest-labs/flux-2-klein-4b تأیید شد.'
          : 'اتصال با Cloudflare Workers AI برقرار شد (توکن و Account ID معتبر هستند).',
      };
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return { ok: false, message: 'مهلت زمانی ارتباط با سرور کلادفلر به پایان رسید (Timeout).' };
      }
      return {
        ok: false,
        message: 'خطا در برقراری ارتباط شبکه‌ای با سرور Cloudflare Workers AI.',
      };
    } finally {
      clearTimeout(timeout);
    }
  }

  async generateHairstyleEdit(input: AIImageEditInput): Promise<AIImageEditOutput> {
    const safeAccountId = validateAccountId(input.accountId);
    if (!safeAccountId) {
      throw new Error('شناسه Account ID کلادفلر در تنظیمات مدیریت نامعتبر است.');
    }

    const token = input.apiToken?.trim();
    if (!token) {
      throw new Error('کلید API کلادفلر در تنظیمات مدیریت پیکربندی نشده است.');
    }

    const customerImage = parseDataUrlImage(input.customerImageDataUrl);
    if (!customerImage) {
      throw new Error('تصویر ارسالی کاربر معتبر نیست یا حجم آن بیش از حد مجاز (۶ مگابایت) است.');
    }

    const referenceImage = await resolveSafeLocalOrDataImage(input.referenceImagePathOrDataUrl);
    const fullPrompt = buildIdentityPreservingHairPrompt(input, Boolean(referenceImage));

    const formData = new FormData();
    formData.append('prompt', fullPrompt);
    formData.append(
      'input_image_0',
      new Blob([new Uint8Array(customerImage.buffer)], { type: customerImage.mime }),
      `customer.${customerImage.ext}`
    );

    if (referenceImage) {
      formData.append(
        'input_image_1',
        new Blob([new Uint8Array(referenceImage.buffer)], { type: referenceImage.mime }),
        `reference.${referenceImage.ext}`
      );
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 55000);

    try {
      const endpoint = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(
        safeAccountId
      )}/ai/run/${this.modelSlug}`;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
        signal: controller.signal,
      });

      const contentType = res.headers.get('content-type') || '';

      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        throw new Error(mapCloudflareError(res.status, errBody));
      }

      if (contentType.startsWith('image/')) {
        const arrayBuf = await res.arrayBuffer();
        const b64 = Buffer.from(arrayBuf).toString('base64');
        const mime = contentType.split(';')[0].trim() || 'image/png';
        return {
          imageDataUrl: `data:${mime};base64,${b64}`,
          providerId: this.id,
          modelSlug: this.modelSlug,
          usedReferenceImage: Boolean(referenceImage),
        };
      }

      const jsonText = await res.text();
      let json: {
        success?: boolean;
        result?: { image?: string };
        image?: string;
        errors?: Array<{ message?: string }>;
      };
      try {
        json = JSON.parse(jsonText);
      } catch {
        throw new Error('پاسخ دریافتی از سرویس کلادفلر فرمت تصویری معتبری نداشت.');
      }

      const rawBase64 = json?.result?.image || json?.image;
      if (!rawBase64 || typeof rawBase64 !== 'string') {
        const cfMsg = json?.errors?.[0]?.message;
        throw new Error(
          cfMsg
            ? `مدل هوش مصنوعی تصویری برنگرداند: ${cfMsg}`
            : 'سرویس کلادفلر خروجی تصویری تولید نکرد.'
        );
      }

      const imageDataUrl = rawBase64.startsWith('data:image/')
        ? rawBase64
        : `data:image/png;base64,${rawBase64}`;

      return {
        imageDataUrl,
        providerId: this.id,
        modelSlug: this.modelSlug,
        usedReferenceImage: Boolean(referenceImage),
      };
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        throw new Error('زمان پردازش هوش مصنوعی به پایان رسید. لطفاً با یک عکس با حجم مناسب مجدداً تلاش کنید.');
      }
      throw err;
    } finally {
      clearTimeout(timeout);
    }
  }
}

const ADAPTER_REGISTRY: Record<AIProviderId, AIImageEditAdapter> = {
  'cloudflare-flux-2-klein-4b': new CloudflareFlux2KleinAdapter(),
};

export function getAIAdapter(providerId: AIProviderId): AIImageEditAdapter {
  return ADAPTER_REGISTRY[providerId] || ADAPTER_REGISTRY['cloudflare-flux-2-klein-4b'];
}

export function listAIAdapters(): AIImageEditAdapter[] {
  return Object.values(ADAPTER_REGISTRY);
}
