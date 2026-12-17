import type {
  AdminDashboardData,
  AdminHairstyleModel,
  PublicHairstyleModel,
} from '../types';

// In-memory admin session token ONLY (never persisted to localStorage/sessionStorage)
let inMemoryAdminToken: string | null = null;

export function setAdminSessionToken(token: string | null) {
  inMemoryAdminToken = token;
}

export function getAdminSessionToken(): string | null {
  return inMemoryAdminToken;
}

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const text = await res.text();
  let data: any = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error('پاسخ دریافتی از سرور نامعتبر بود.');
  }
  if (!res.ok) {
    throw new Error(data?.error || data?.message || `خطای سرور (${res.status})`);
  }
  return data as T;
}

function adminHeaders(extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...extra,
  };
  if (inMemoryAdminToken) {
    headers.Authorization = `Bearer ${inMemoryAdminToken}`;
  }
  return headers;
}

// Public customer simulator endpoints
export async function fetchSalonSimulatorCatalog(
  salonId: string,
  gender: 'women' | 'men' | 'both'
): Promise<{
  salonId: string;
  models: PublicHairstyleModel[];
  aiReady: boolean;
  activeProvider: string;
}> {
  const params = new URLSearchParams({ salonId, gender });
  const res = await fetch(`/api/simulator/catalog?${params.toString()}`);
  return parseJsonResponse(res);
}

export async function generateHairstyleSimulation(payload: {
  salonId: string;
  salonGender: 'women' | 'men' | 'both';
  modelId: string;
  customerImageDataUrl: string;
}): Promise<{
  success: boolean;
  resultImageDataUrl: string;
  modelId: string;
  modelName: string;
  providerId: string;
  modelSlug: string;
  usedReferenceImage: boolean;
}> {
  const res = await fetch('/api/simulator/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

// Admin authentication endpoints
export async function fetchAdminAuthStatus(): Promise<{
  authenticated: boolean;
  needsSetup: boolean;
  authSource: 'env' | 'saved-hash' | 'unset';
}> {
  const res = await fetch('/api/admin/auth/status', {
    headers: adminHeaders(),
  });
  return parseJsonResponse(res);
}

export async function setupAdminPassword(password: string): Promise<{
  success: boolean;
  token: string;
  expiresAt: number;
}> {
  const res = await fetch('/api/admin/auth/setup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  const data = await parseJsonResponse<{ success: boolean; token: string; expiresAt: number }>(res);
  inMemoryAdminToken = data.token;
  return data;
}

export async function loginAdmin(password: string): Promise<{
  success: boolean;
  token: string;
  expiresAt: number;
}> {
  const res = await fetch('/api/admin/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  const data = await parseJsonResponse<{ success: boolean; token: string; expiresAt: number }>(res);
  inMemoryAdminToken = data.token;
  return data;
}

export async function logoutAdmin(): Promise<void> {
  try {
    await fetch('/api/admin/auth/logout', {
      method: 'POST',
      headers: adminHeaders(),
    });
  } finally {
    inMemoryAdminToken = null;
  }
}

// Admin management endpoints
export async function fetchAdminDashboard(): Promise<AdminDashboardData> {
  const res = await fetch('/api/admin/dashboard', {
    headers: adminHeaders(),
  });
  return parseJsonResponse(res);
}

export async function saveProviderConfig(payload: {
  activeProvider?: 'cloudflare-flux-2-klein-4b';
  accountId?: string;
  apiToken?: string;
  clearStoredKeys?: boolean;
}): Promise<{
  success: boolean;
  activeProvider: string;
  configured: boolean;
  source: 'admin-panel' | 'env' | 'none';
  maskedApiKey: string;
  maskedAccountId: string;
}> {
  const res = await fetch('/api/admin/provider/config', {
    method: 'PUT',
    headers: adminHeaders(),
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function testProviderConnection(payload?: {
  accountId?: string;
  apiToken?: string;
}): Promise<{ ok: boolean; message: string }> {
  const res = await fetch('/api/admin/provider/test', {
    method: 'POST',
    headers: adminHeaders(),
    body: JSON.stringify(payload || {}),
  });
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return { ok: false, message: 'پاسخ تست اتصال نامعتبر بود.' };
  }
}

export async function createHairstyleModel(payload: {
  name: string;
  gender: 'women' | 'men';
  description: string;
  prompt: string;
  sampleImages: {
    front: string;
    threeQuarter?: string;
    side?: string;
  };
  active: boolean;
  tags: string[];
}): Promise<{ success: boolean; model: AdminHairstyleModel }> {
  const res = await fetch('/api/admin/models', {
    method: 'POST',
    headers: adminHeaders(),
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function updateHairstyleModel(
  id: string,
  payload: Partial<{
    name: string;
    gender: 'women' | 'men';
    description: string;
    prompt: string;
    sampleImages: {
      front: string;
      threeQuarter?: string;
      side?: string;
    };
    active: boolean;
    tags: string[];
  }>
): Promise<{ success: boolean; model: AdminHairstyleModel }> {
  const res = await fetch(`/api/admin/models/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: adminHeaders(),
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function deleteHairstyleModel(id: string): Promise<{ success: boolean }> {
  const res = await fetch(`/api/admin/models/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: adminHeaders(),
  });
  return parseJsonResponse(res);
}

export async function saveSalonModelAssignments(
  salonId: string,
  modelIds: string[]
): Promise<{ success: boolean; salonId: string; modelIds: string[] }> {
  const res = await fetch(`/api/admin/salons/${encodeURIComponent(salonId)}/models`, {
    method: 'PUT',
    headers: adminHeaders(),
    body: JSON.stringify({ modelIds }),
  });
  return parseJsonResponse(res);
}

/**
 * Resizes and compresses an uploaded browser image file to <= maxDim (e.g., 512px for FLUX.2 Klein 4B reference compatibility)
 */
export function compressImageFileToDataUrl(
  file: File,
  maxDim = 512,
  quality = 0.88
): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('لطفاً فقط فایل تصویری معتبر انتخاب کنید.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('خواندن فایل تصویر ناموفق بود.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('فرمت تصویر قابل پردازش نیست.'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const targetW = Math.max(64, Math.round(img.width * scale));
        const targetH = Math.max(64, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('امکان پردازش تصویر در مرورگر وجود ندارد.'));
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}
