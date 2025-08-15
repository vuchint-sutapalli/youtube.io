import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { youtubeUrlSchema, type TranscriptData } from "@shared/schema";
import { z } from "zod";

// YouTube transcript fetching function
async function fetchYouTubeTranscript(videoId: string): Promise<TranscriptData> {
  // In a real implementation, this would use youtube-transcript or similar library
  // For now, we'll simulate the response structure
  
  // Extract video ID from URL
  const metadata = {
    id: videoId,
    title: "How to Build Modern Web Applications with React and TypeScript",
    channel: "Tech Academy",
    duration: "12:34",
    views: "1.2M views",
    publishDate: "Published 2 days ago",
    thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
  };

  const segments = [
    {
      timestamp: "00:15",
      start: 15,
      duration: 30,
      text: "Welcome to this comprehensive tutorial on building modern web applications. In this video, we'll explore the latest technologies and best practices."
    },
    {
      timestamp: "00:45",
      start: 45,
      duration: 35,
      text: "First, let's start by setting up our development environment. We'll need Node.js, npm, and a good code editor like VS Code."
    },
    {
      timestamp: "01:20",
      start: 80,
      duration: 50,
      text: "React has become the go-to library for building user interfaces. Its component-based architecture makes it incredibly powerful for creating reusable UI elements."
    },
    {
      timestamp: "02:10",
      start: 130,
      duration: 55,
      text: "TypeScript adds static typing to JavaScript, which helps catch errors early in development and improves code maintainability."
    },
    {
      timestamp: "03:05",
      start: 185,
      duration: 85,
      text: "Now, let's create our first component. We'll start with a simple header component that will be used across our application."
    },
    {
      timestamp: "04:30",
      start: 270,
      duration: 60,
      text: "State management is crucial in React applications. We'll use React hooks like useState and useEffect to manage component state."
    }
  ];

  const rawText = segments.map(s => s.text).join(' ');

  return {
    videoId,
    metadata,
    segments,
    rawText
  };
}

function extractVideoId(url: string): string {
  const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/;
  const match = url.match(regex);
  return match ? match[1] : '';
}

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Fetch transcript endpoint
  app.post("/api/transcript", async (req, res) => {
    try {
      const { url } = youtubeUrlSchema.parse(req.body);
      const videoId = extractVideoId(url);
      
      if (!videoId) {
        return res.status(400).json({ message: "Invalid YouTube URL" });
      }

      // Check if transcript already exists in storage
      let transcript = await storage.getTranscript(videoId);
      
      if (!transcript) {
        // Fetch new transcript
        transcript = await fetchYouTubeTranscript(videoId);
        await storage.saveTranscript(transcript);
      }

      res.json(transcript);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid request data", errors: error.errors });
      }
      console.error("Error fetching transcript:", error);
      res.status(500).json({ message: "Failed to fetch transcript" });
    }
  });

  // Download transcript in different formats
  app.post("/api/transcript/download", async (req, res) => {
    try {
      const { videoId, format } = req.body;
      
      if (!videoId || !format) {
        return res.status(400).json({ message: "VideoId and format are required" });
      }

      const transcript = await storage.getTranscript(videoId);
      
      if (!transcript) {
        return res.status(404).json({ message: "Transcript not found" });
      }

      let content = "";
      let contentType = "text/plain";
      let filename = `transcript_${videoId}`;

      switch (format) {
        case "txt":
          content = transcript.rawText;
          filename += ".txt";
          break;
        
        case "srt":
          content = transcript.segments.map((segment, index) => {
            const startTime = formatSrtTime(segment.start);
            const endTime = formatSrtTime(segment.start + segment.duration);
            return `${index + 1}\n${startTime} --> ${endTime}\n${segment.text}\n`;
          }).join('\n');
          contentType = "application/x-subrip";
          filename += ".srt";
          break;
        
        case "vtt":
          content = "WEBVTT\n\n" + transcript.segments.map(segment => {
            const startTime = formatVttTime(segment.start);
            const endTime = formatVttTime(segment.start + segment.duration);
            return `${startTime} --> ${endTime}\n${segment.text}\n`;
          }).join('\n');
          contentType = "text/vtt";
          filename += ".vtt";
          break;
        
        default:
          return res.status(400).json({ message: "Invalid format" });
      }

      res.setHeader('Content-Type', contentType);
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.send(content);
    } catch (error) {
      console.error("Error downloading transcript:", error);
      res.status(500).json({ message: "Failed to download transcript" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function formatSrtTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const milliseconds = Math.floor((seconds % 1) * 1000);
  
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')},${milliseconds.toString().padStart(3, '0')}`;
}

function formatVttTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const milliseconds = Math.floor((seconds % 1) * 1000);
  
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
}
