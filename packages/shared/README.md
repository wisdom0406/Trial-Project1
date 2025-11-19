# @repo/shared

Shared TypeScript types, interfaces, and utility functions consumed by all Node/TS workspaces in the monorepo.

## Usage

```typescript
import { VideoJob, createJob, VideoProcessingStatus } from '@repo/shared';

const job = createJob({
  assetId: 'asset-123',
  priority: 'high',
  submittedBy: 'user-456',
});
```

This package is compiled by TypeScript and outputs declarations to `dist/` so that consuming workspaces can have proper type-checking.
