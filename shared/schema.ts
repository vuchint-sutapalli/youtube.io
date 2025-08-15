import { z } from "zod";

export const transcriptSegmentSchema = z.object({
  timestamp: z.string(),
  start: z.number(),
  duration: z.number(),
  text: z.string(),
});

export const videoMetadataSchema = z.object({
  id: z.string(),
  title: z.string(),
  channel: z.string(),
  duration: z.string(),
  views: z.string(),
  publishDate: z.string(),
  thumbnail: z.string(),
});

export const transcriptDataSchema = z.object({
  videoId: z.string(),
  metadata: videoMetadataSchema,
  segments: z.array(transcriptSegmentSchema),
  rawText: z.string(),
});

export const youtubeUrlSchema = z.object({
  url: z.string().url().refine((url) => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+(&[\w=]*)?$/;
    return youtubeRegex.test(url);
  }, "Invalid YouTube URL format"),
});

export type TranscriptSegment = z.infer<typeof transcriptSegmentSchema>;
export type VideoMetadata = z.infer<typeof videoMetadataSchema>;
export type TranscriptData = z.infer<typeof transcriptDataSchema>;
export type YoutubeUrl = z.infer<typeof youtubeUrlSchema>;
