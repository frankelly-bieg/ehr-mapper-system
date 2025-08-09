import { z } from 'zod';

export function buildSchemaFromData(data: Record<string, string>) {
  const shape: Record<string, z.ZodString> = {};
  for (const key of Object.keys(data)) {
    shape[key] = z.string().min(1, { message: 'Answer is required' });
  }
  return z.object(shape);
}