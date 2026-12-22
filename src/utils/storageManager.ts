/**
 * مدیریت متمرکز و سازگار با گذشته برای ذخیره‌سازی پایدار LocalStorage در زیبانو
 * تمام کلیدهای قبلی برای حفظ کامل داده‌های ذخیره‌شده کاربران ثابت نگه داشته شده‌اند.
 */

export const ZIBANO_STORAGE_KEYS = {
  salons: 'zibano_salons_v1',
  portfolioMigrated: 'zibano_portfolio_v3_migrated',
  bookings: 'zibano_bookings_v1',
  compare: 'zibano_compare_v1',
  account: 'zibano_account_v1',
  accounts: 'zibano_accounts_v1',
  simulatorQuota: 'zibano_simulator_quota_v1',
  simulatorClientKey: 'zibano_simulator_client_id_v1'
} as const;

export const SIMULATOR_QUOTA_RULES = {
  maxCustomersPerSalonMonthly: 20,
  maxOutputsPerCustomerMonthly: 2
} as const;

interface SimulatorQuotaSchema {
  version: 1;
  // monthKey (YYYY-MM) -> salonId -> customerKey -> successfulCount
  usage: Record<string, Record<string, Record<string, number>>>;
}

export interface SalonQuotaStatus {
  monthKey: string;
  usedByCustomer: number;
  remainingForCustomer: number;
  maxPerCustomer: number;
  uniqueCustomersCount: number;
  maxCustomersPerSalon: number;
  isAllowed: boolean;
  reason?: string;
}

export function getCurrentMonthKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeWriteJson<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getOrCreateSimulatorCustomerKey(): string {
  try {
    const activeAccount = safeReadJson<{ id?: string; phone?: string } | null>(
      ZIBANO_STORAGE_KEYS.account,
      null
    );
    if (activeAccount?.id) return `user:${activeAccount.id}`;
    if (activeAccount?.phone) return `phone:${activeAccount.phone}`;

    const existing = localStorage.getItem(ZIBANO_STORAGE_KEYS.simulatorClientKey);
    if (existing && existing.trim().length > 4) return existing;

    const generated = `guest:${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(ZIBANO_STORAGE_KEYS.simulatorClientKey, generated);
    return generated;
  } catch {
    return 'guest:session';
  }
}

function readQuotaStore(): SimulatorQuotaSchema {
  const raw = safeReadJson<Partial<SimulatorQuotaSchema> | null>(
    ZIBANO_STORAGE_KEYS.simulatorQuota,
    null
  );
  if (raw && raw.version === 1 && raw.usage && typeof raw.usage === 'object') {
    return { version: 1, usage: raw.usage };
  }
  return { version: 1, usage: {} };
}

export function getSalonQuotaStatus(
  salonId: string,
  customerKey?: string
): SalonQuotaStatus {
  const monthKey = getCurrentMonthKey();
  const key = customerKey || getOrCreateSimulatorCustomerKey();
  const store = readQuotaStore();
  const salonUsage = store.usage[monthKey]?.[salonId] || {};
  const uniqueCustomers = Object.keys(salonUsage).filter((k) => salonUsage[k] > 0);
  const usedByCustomer = salonUsage[key] || 0;
  const maxPerCustomer = SIMULATOR_QUOTA_RULES.maxOutputsPerCustomerMonthly;
  const maxCustomersPerSalon = SIMULATOR_QUOTA_RULES.maxCustomersPerSalonMonthly;
  const remainingForCustomer = Math.max(0, maxPerCustomer - usedByCustomer);

  if (usedByCustomer >= maxPerCustomer) {
    return {
      monthKey,
      usedByCustomer,
      remainingForCustomer: 0,
      maxPerCustomer,
      uniqueCustomersCount: uniqueCustomers.length,
      maxCustomersPerSalon,
      isAllowed: false,
      reason: `سهمیه ماهانه شما در این سالن (${maxPerCustomer} خروجی موفق در ماه) به پایان رسیده است.`
    };
  }

  const isExistingCustomer = usedByCustomer > 0;
  if (!isExistingCustomer && uniqueCustomers.length >= maxCustomersPerSalon) {
    return {
      monthKey,
      usedByCustomer,
      remainingForCustomer,
      maxPerCustomer,
      uniqueCustomersCount: uniqueCustomers.length,
      maxCustomersPerSalon,
      isAllowed: false,
      reason: `ظرفیت مشتریان تحت پوشش شبیه‌ساز این سالن (${maxCustomersPerSalon} مشتری در ماه) تکمیل شده است.`
    };
  }

  return {
    monthKey,
    usedByCustomer,
    remainingForCustomer,
    maxPerCustomer,
    uniqueCustomersCount: uniqueCustomers.length,
    maxCustomersPerSalon,
    isAllowed: true
  };
}

/**
 * کسر سهمیه فقط و فقط پس از تولید موفق تصویر هوش مصنوعی فراخوانی می‌شود.
 * در صورت خطای فنی یا عدم تنظیم API هیچ سهمیه‌ای کسر نخواهد شد.
 */
export function recordSuccessfulSimulation(
  salonId: string,
  customerKey?: string
): SalonQuotaStatus {
  const monthKey = getCurrentMonthKey();
  const key = customerKey || getOrCreateSimulatorCustomerKey();
  const store = readQuotaStore();

  if (!store.usage[monthKey]) store.usage[monthKey] = {};
  if (!store.usage[monthKey][salonId]) store.usage[monthKey][salonId] = {};

  const current = store.usage[monthKey][salonId][key] || 0;
  store.usage[monthKey][salonId][key] = current + 1;

  safeWriteJson(ZIBANO_STORAGE_KEYS.simulatorQuota, store);
  return getSalonQuotaStatus(salonId, key);
}
