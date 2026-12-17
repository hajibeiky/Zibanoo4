import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import type {
  AIProviderId,
  EncryptedSecretBlob,
  HairstyleModel,
  PersistedSimulatorState,
  ProviderTestResult,
  PublicHairstyleModel,
} from '../types.ts';
import {
  INITIAL_HAIRSTYLE_MODELS,
  INITIAL_SALON_MODEL_MAP,
  getDefaultModelIdsForGender,
} from '../data/hairstyleSeed.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STATE_FILE_PATH = path.resolve(DATA_DIR, 'simulator-state.json');
const MASTER_KEY_PATH = path.resolve(DATA_DIR, '.master.key');
const UPSTASH_KEY = 'zibano:simulator:state:v1';

let cachedEncryptionKey: Buffer | null = null;
let memoryFallbackState: PersistedSimulatorState | null = null;


function getPersistenceDriverKind(): 'upstash-kv' | 'persistent-disk' | 'ephemeral-memory' {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    return 'upstash-kv';
  }
  if (process.env.NETLIFY === 'true' || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return 'ephemeral-memory';
  }
  return 'persistent-disk';
}

async function getEncryptionKey(): Promise<Buffer> {
  if (cachedEncryptionKey) return cachedEncryptionKey;

  const envSecret = process.env.CONFIG_ENCRYPTION_SECRET;
  if (envSecret && envSecret.trim().length >= 16) {
    cachedEncryptionKey = crypto
      .scryptSync(envSecret.trim(), 'zibano-simulator-salt-v1', 32);
    return cachedEncryptionKey;
  }

  // Persistent local server key file (gitignored inside /data) so encrypted secrets survive restarts in dev/node
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const existing = await fs.readFile(MASTER_KEY_PATH, 'utf8');
    const trimmed = existing.trim();
    if (/^[0-9a-f]{64}$/i.test(trimmed)) {
      cachedEncryptionKey = Buffer.from(trimmed, 'hex');
      return cachedEncryptionKey;
    }
  } catch {
    // create below if writable
  }

  const generated = crypto.randomBytes(32);
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(MASTER_KEY_PATH, generated.toString('hex'), { mode: 0o600 });
  } catch {
    // read-only environment fallback
  }
  cachedEncryptionKey = generated;
  return cachedEncryptionKey;
}

async function encryptSecret(plaintext: string): Promise<EncryptedSecretBlob> {
  const key = await getEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return {
    iv: iv.toString('base64'),
    authTag: authTag.toString('base64'),
    ciphertext: encrypted.toString('base64'),
  };
}

async function decryptSecret(blob: EncryptedSecretBlob | undefined): Promise<string | null> {
  if (!blob?.iv || !blob?.authTag || !blob?.ciphertext) return null;
  try {
    const key = await getEncryptionKey();
    const decipher = crypto.createDecipheriv(
      'aes-256-gcm',
      key,
      Buffer.from(blob.iv, 'base64')
    );
    decipher.setAuthTag(Buffer.from(blob.authTag, 'base64'));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(blob.ciphertext, 'base64')),
      decipher.final(),
    ]);
    return decrypted.toString('utf8');
  } catch {
    return null;
  }
}

export function maskSecret(value: string | null | undefined): string {
  if (!value) return '';
  const trimmed = value.trim();
  if (trimmed.length <= 4) return '••••';
  return `••••••••${trimmed.slice(-4)}`;
}

async function readFromUpstash(): Promise<PersistedSimulatorState | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const res = await fetch(`${url.replace(/\/$/, '')}/get/${encodeURIComponent(UPSTASH_KEY)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { result?: string | null };
  if (!data?.result) return null;
  return JSON.parse(data.result) as PersistedSimulatorState;
}

async function writeToUpstash(state: PersistedSimulatorState): Promise<void> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return;
  await fetch(`${url.replace(/\/$/, '')}/set/${encodeURIComponent(UPSTASH_KEY)}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(JSON.stringify(state)),
  });
}

function createDefaultState(): PersistedSimulatorState {
  return {
    version: 3,
    activeProvider: 'cloudflare-flux-2-klein-4b',
    secrets: {},
    providerStatus: {},
    models: INITIAL_HAIRSTYLE_MODELS.map((m) => ({
      ...m,
      sampleImages: { ...m.sampleImages },
      tags: [...m.tags],
    })),
    salonModelMap: Object.fromEntries(
      Object.entries(INITIAL_SALON_MODEL_MAP).map(([k, v]) => [k, [...v]])
    ),
  };
}

function normalizeState(raw: Partial<PersistedSimulatorState> | null | undefined): PersistedSimulatorState {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object') return base;

  const seedById = new Map(INITIAL_HAIRSTYLE_MODELS.map((m) => [m.id, m]));
  let models = Array.isArray(raw.models) && raw.models.length > 0 ? [...raw.models] : base.models;
  let salonModelMap =
    raw.salonModelMap && typeof raw.salonModelMap === 'object'
      ? { ...base.salonModelMap, ...raw.salonModelMap }
      : base.salonModelMap;

  if ((raw.version || 1) < 3) {
    // Preserve custom/edited models and refresh only untouched built-in seed entries
    models = models.map((m) => {
      const seed = seedById.get(m.id);
      if (
        seed &&
        (m.updatedAt === '2026-12-17T00:00:00.000Z' || m.updatedAt === '2026-12-17T08:15:00.000Z')
      ) {
        return {
          ...seed,
          sampleImages: { ...seed.sampleImages },
          tags: [...seed.tags],
        };
      }
      return m;
    });

    // Append any newly introduced curly seed models if missing
    const existingIds = new Set(models.map((m) => m.id));
    const missingSeeds = INITIAL_HAIRSTYLE_MODELS.filter((s) => !existingIds.has(s.id)).map((s) => ({
      ...s,
      sampleImages: { ...s.sampleImages },
      tags: [...s.tags],
    }));
    models = [...missingSeeds, ...models];

    // Ensure women's and men's salon mappings match mockData salon genders cleanly
    salonModelMap = {
      ...salonModelMap,
      'salon-1': [...INITIAL_SALON_MODEL_MAP['salon-1']],
      'salon-2': [...INITIAL_SALON_MODEL_MAP['salon-2']],
      'salon-3': [...INITIAL_SALON_MODEL_MAP['salon-3']],
      'salon-4': [...INITIAL_SALON_MODEL_MAP['salon-4']],
      'salon-5': [...INITIAL_SALON_MODEL_MAP['salon-5']],
      'salon-6': [...INITIAL_SALON_MODEL_MAP['salon-6']],
      'salon-7': [...INITIAL_SALON_MODEL_MAP['salon-7']],
      'salon-8': [...INITIAL_SALON_MODEL_MAP['salon-8']],
    };
  }

  return {
    version: 3,
    activeProvider: raw.activeProvider || base.activeProvider,
    adminPasswordHash: raw.adminPasswordHash,
    secrets: raw.secrets || {},
    providerStatus: raw.providerStatus || {},
    models,
    salonModelMap,
  };
}

export async function loadSimulatorState(): Promise<PersistedSimulatorState> {
  const driver = getPersistenceDriverKind();
  if (driver === 'upstash-kv') {
    try {
      const fromKv = await readFromUpstash();
      if (fromKv) return normalizeState(fromKv);
    } catch (err) {
      console.warn('[simulatorStore] Upstash read fallback:', err instanceof Error ? err.message : 'error');
    }
  }

  try {
    const raw = await fs.readFile(STATE_FILE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as PersistedSimulatorState;
    return normalizeState(parsed);
  } catch {
    if (memoryFallbackState) {
      return normalizeState(memoryFallbackState);
    }
    const fresh = createDefaultState();
    await saveSimulatorState(fresh).catch(() => {});
    return fresh;
  }
}

export async function saveSimulatorState(state: PersistedSimulatorState): Promise<void> {
  memoryFallbackState = state;
  const driver = getPersistenceDriverKind();

  if (driver === 'upstash-kv') {
    await writeToUpstash(state);
    return;
  }

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmpPath = `${STATE_FILE_PATH}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(state, null, 2), { encoding: 'utf8', mode: 0o600 });
    await fs.rename(tmpPath, STATE_FILE_PATH);
  } catch (err) {
    if (driver === 'persistent-disk') {
      throw err;
    }
  }
}

export async function resolveCloudflareCredentials(state?: PersistedSimulatorState): Promise<{
  accountId: string | null;
  apiToken: string | null;
  source: 'admin-panel' | 'env' | 'none';
}> {
  const current = state || (await loadSimulatorState());
  const storedToken = await decryptSecret(current.secrets.cloudflareApiTokenEnc);
  const storedAccountId = await decryptSecret(current.secrets.cloudflareAccountIdEnc);

  const envToken = process.env.CLOUDFLARE_API_TOKEN?.trim() || null;
  const envAccountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim() || null;

  if (storedToken && storedAccountId) {
    return {
      apiToken: storedToken,
      accountId: storedAccountId,
      source: 'admin-panel',
    };
  }

  const finalToken = storedToken || envToken;
  const finalAccountId = storedAccountId || envAccountId;

  if (finalToken && finalAccountId) {
    return {
      apiToken: finalToken,
      accountId: finalAccountId,
      source: storedToken || storedAccountId ? 'admin-panel' : 'env',
    };
  }

  return {
    apiToken: finalToken,
    accountId: finalAccountId,
    source: 'none',
  };
}

export async function updateCloudflareCredentials(params: {
  activeProvider?: AIProviderId;
  accountId?: string;
  apiToken?: string;
}): Promise<PersistedSimulatorState> {
  const state = await loadSimulatorState();

  if (params.activeProvider) {
    state.activeProvider = params.activeProvider;
  }

  if (typeof params.accountId === 'string' && params.accountId.trim()) {
    state.secrets.cloudflareAccountIdEnc = await encryptSecret(params.accountId.trim());
  }

  if (typeof params.apiToken === 'string' && params.apiToken.trim()) {
    state.secrets.cloudflareApiTokenEnc = await encryptSecret(params.apiToken.trim());
  }

  await saveSimulatorState(state);
  return state;
}

export async function clearCloudflareCredentials(): Promise<PersistedSimulatorState> {
  const state = await loadSimulatorState();
  state.secrets = {};
  delete state.providerStatus['cloudflare-flux-2-klein-4b'];
  await saveSimulatorState(state);
  return state;
}

export async function saveProviderTestResult(
  providerId: string,
  result: ProviderTestResult
): Promise<void> {
  const state = await loadSimulatorState();
  state.providerStatus[providerId] = result;
  await saveSimulatorState(state);
}

export function toPublicModel(model: HairstyleModel): PublicHairstyleModel {
  return {
    id: model.id,
    name: model.name,
    gender: model.gender,
    description: model.description,
    sampleImages: { ...model.sampleImages },
    active: model.active,
    tags: [...model.tags],
  };
}

export function getModelsForSalonFromState(
  state: PersistedSimulatorState,
  salonId: string,
  salonGender: 'women' | 'men' | 'both' = 'women',
  activeOnly = true
): HairstyleModel[] {
  const mappedIds = state.salonModelMap[salonId];
  const allowedIds = Array.isArray(mappedIds)
    ? new Set(mappedIds)
    : new Set(getDefaultModelIdsForGender(salonGender));

  return state.models.filter((m) => {
    if (activeOnly && !m.active) return false;
    if (salonGender !== 'both' && m.gender !== salonGender) return false;
    return allowedIds.has(m.id);
  });
}

export function getPersistenceSummary() {
  const driver = getPersistenceDriverKind();
  return {
    driver,
    isDurable: driver === 'persistent-disk' || driver === 'upstash-kv',
  };
}
