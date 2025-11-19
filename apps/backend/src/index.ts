import { createJob } from '@repo/shared';

const PORT = process.env.PORT ?? 3000;

console.log(`Backend service starting on port ${PORT}...`);
console.log('Example job creation:', createJob({ priority: 'high' }));

console.log('Backend placeholder - Add your Express/Fastify/etc. server here!');
