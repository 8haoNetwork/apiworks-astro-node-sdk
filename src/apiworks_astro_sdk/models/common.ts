import { z } from 'zod';

// ApiResp schema for API response wrapping
export const ApiRespSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    code: z.number().describe('Status code, 0 for success'),
    msg: z.string().optional().describe('Message'),
    data: dataSchema.optional().describe('Response payload'),
    exe_time: z.number().default(0).describe('Execution time in seconds'),
  });

// TimeAndLocation schema for birth/transit point
export const TimeAndLocationSchema = z.object({
  birth_dt: z.string().describe('Datetime string, format: 1999-10-17 21:00:00'),
  tz: z.number().default(8).describe('Timezone offset'),
  longitude: z.number().describe('Longitude'),
  latitude: z.number().describe('Latitude'),
  dst_auto: z.boolean().default(true).describe('Auto DST adjustment (China)'),
});

export type TimeAndLocation = z.infer<typeof TimeAndLocationSchema>;
