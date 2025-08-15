import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download } from "lucide-react";

interface UrlInputProps {
  onSubmit: (url: string) => void;
  isLoading: boolean;
}

export function UrlInput({ onSubmit, isLoading }: UrlInputProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const validateYouTubeUrl = (url: string): boolean => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+(&[\w=]*)?$/;
    return youtubeRegex.test(url);
  };

  const handleSubmit = () => {
    setError("");
    
    if (!url.trim()) {
      setError("Please enter a YouTube URL");
      return;
    }

    if (!validateYouTubeUrl(url)) {
      setError("Invalid YouTube URL format");
      return;
    }

    onSubmit(url);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8 animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
        Enter YouTube URL
      </h2>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="url"
            placeholder="https://www.youtube.com/watch?v=..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full"
            aria-label="YouTube URL input"
            aria-describedby={error ? "url-error" : undefined}
          />
          {error && (
            <p id="url-error" className="mt-2 text-sm text-red-600 dark:text-red-400 font-medium" role="alert" aria-live="polite">
              {error}
            </p>
          )}
        </div>
        
        <Button 
          onClick={handleSubmit}
          disabled={isLoading || !url.trim()}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 focus:bg-red-700 active:bg-red-800 text-white font-semibold border-2 border-red-600 hover:border-red-700 focus:border-red-700 focus:ring-4 focus:ring-red-200 dark:focus:ring-red-900 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          aria-label="Get YouTube transcript"
        >
          <Download className="w-4 h-4 mr-2" aria-hidden="true" />
          Get Transcript
        </Button>
      </div>
    </div>
  );
}
