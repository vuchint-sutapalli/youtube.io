import { apiRequest } from "./queryClient";
import { type TranscriptData, youtubeUrlSchema } from "@shared/schema";

export async function fetchTranscript(url: string): Promise<TranscriptData> {
  const validatedUrl = youtubeUrlSchema.parse({ url });
  
  const response = await apiRequest("POST", "/api/transcript", validatedUrl);
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to fetch transcript");
  }
  
  return response.json();
}
