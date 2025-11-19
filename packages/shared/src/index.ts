export type VideoProcessingStatus = 'pending' | 'queued' | 'processing' | 'failed' | 'completed';

export interface VideoAsset {
  id: string;
  title: string;
  description?: string;
  sourceUrl: string;
  outputUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface VideoJob {
  id: string;
  assetId: string;
  status: VideoProcessingStatus;
  failureReason?: string;
  priority: 'low' | 'normal' | 'high';
  submittedBy: string;
  updatedAt: string;
}

export interface PaginatedResult<T> {
  items: T[];
  cursor?: string;
  hasMore: boolean;
}

export const createJob = (overrides: Partial<VideoJob>): VideoJob => ({
  id: overrides.id ?? 'job_' + Date.now(),
  assetId: overrides.assetId ?? 'asset_' + Date.now(),
  status: overrides.status ?? 'pending',
  priority: overrides.priority ?? 'normal',
  submittedBy: overrides.submittedBy ?? 'system',
  updatedAt: overrides.updatedAt ?? new Date().toISOString(),
});
