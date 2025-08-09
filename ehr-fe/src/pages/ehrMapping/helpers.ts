import { z, ZodType, ZodError } from 'zod';
import type { MappingFieldObject } from '@/pages/ehrMapping/types';

const uppercasePattern = /^[A-Z0-9_]+$/;

const uppercaseStringOrNested: ZodType<string | MappingFieldObject> = z.lazy(() =>
  z.union([
    z.string().regex(uppercasePattern, {
      message: 'CUSTOM_UPPERCASE_ERROR',
    }),
    z.record(z.string(), uppercaseStringOrNested)
  ])
);

export const mappingSchema = z.record(z.string(), uppercaseStringOrNested);

export function formatZodError(err: ZodError) {
  return err.issues.map(e => {
    const propertyPath = e.path.join('.');
    if (e.message === 'CUSTOM_UPPERCASE_ERROR') {
      return `The value on property "${propertyPath}" must be an uppercase string without special characters (only "_" is allowed)`;
    }
    return `Error on property "${propertyPath}": ${e.message}`;
  });
}

/**
 * Recursively uppercase all string values in the object
 */
export function uppercaseStrings(obj: string | MappingFieldObject): string | MappingFieldObject {
  if (typeof obj === 'string') {
    return obj.toUpperCase();
  } else if (obj && typeof obj === 'object') {
    const newObj: MappingFieldObject = {};
    for (const key in obj) {
      newObj[key] = uppercaseStrings(obj[key]);
    }
    return newObj;
  }
  return obj;
}

/**
 * Parses JSON, uppercases all strings, validates against schema,
 * and returns the formatted JSON string
 */
export function parseAndFormatMapping(jsonString: string): string {
  const parsed = JSON.parse(jsonString) as MappingFieldObject;
  const uppercased = uppercaseStrings(parsed);
  mappingSchema.parse(uppercased);
  return JSON.stringify(uppercased, null, 2);
}

/**
 * Validates mapping JSON string without formatting
 */
export function validateMapping(jsonString: string): MappingFieldObject {
  const parsed = JSON.parse(jsonString) as MappingFieldObject;
  mappingSchema.parse(parsed);
  return parsed;
}
