import { type TranscriptData } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getTranscript(videoId: string): Promise<TranscriptData | undefined>;
  saveTranscript(transcript: TranscriptData): Promise<TranscriptData>;
}

export class MemStorage implements IStorage {
  private transcripts: Map<string, TranscriptData>;

  constructor() {
    this.transcripts = new Map();
  }

  async getTranscript(videoId: string): Promise<TranscriptData | undefined> {
    return this.transcripts.get(videoId);
  }

  async saveTranscript(transcript: TranscriptData): Promise<TranscriptData> {
    this.transcripts.set(transcript.videoId, transcript);
    return transcript;
  }
}

export const storage = new MemStorage();
