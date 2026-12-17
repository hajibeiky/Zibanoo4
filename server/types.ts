export type HairstyleGender = 'women' | 'men';

export type AIProviderId = 'cloudflare-flux-2-klein-4b';

export interface HairstyleSampleImages {
  front: string;
  threeQuarter?: string;
  side?: string;
}

export interface HairstyleModel {
  id: string;
  name: string;
  gender: HairstyleGender;
  description: string;
  prompt: string;
  sampleImages: HairstyleSampleImages;
  active: boolean;
  tags: string[];
  updatedAt: string;
}

export interface PublicHairstyleModel {
  id: string;
  name: string;
  gender: HairstyleGender;
  description: string;
  sampleImages: HairstyleSampleImages;
  active: boolean;
  tags: string[];
}

export interface EncryptedSecretBlob {
  iv: string;
  authTag: string;
  ciphertext: string;
}

export interface ProviderTestResult {
  lastTestedAt?: string;
  lastTestOk?: boolean;
  lastTestMessage?: string;
}

export interface PersistedSimulatorState {
  version: number;
  activeProvider: AIProviderId;
  adminPasswordHash?: string;
  secrets: {
    cloudflareApiTokenEnc?: EncryptedSecretBlob;
    cloudflareAccountIdEnc?: EncryptedSecretBlob;
  };
  providerStatus: Record<string, ProviderTestResult>;
  models: HairstyleModel[];
  salonModelMap: Record<string, string[]>;
}

export interface AIProviderInfo {
  id: AIProviderId;
  name: string;
  modelSlug: string;
  description: string;
  supportsReferenceImage: boolean;
  configured: boolean;
  source: 'admin-panel' | 'env' | 'none';
  maskedApiKey: string;
  maskedAccountId: string;
  lastTestedAt?: string;
  lastTestOk?: boolean;
  lastTestMessage?: string;
}

export interface AIImageEditInput {
  accountId: string;
  apiToken: string;
  customerImageDataUrl: string;
  referenceImagePathOrDataUrl?: string;
  prompt: string;
  modelName: string;
  gender: HairstyleGender;
}

export interface AIImageEditOutput {
  imageDataUrl: string;
  providerId: AIProviderId;
  modelSlug: string;
  usedReferenceImage: boolean;
}

export interface AIImageEditAdapter {
  id: AIProviderId;
  name: string;
  modelSlug: string;
  description: string;
  supportsReferenceImage: boolean;
  testConnection(credentials: { accountId: string; apiToken: string }): Promise<{
    ok: boolean;
    message: string;
  }>;
  generateHairstyleEdit(input: AIImageEditInput): Promise<AIImageEditOutput>;
}
