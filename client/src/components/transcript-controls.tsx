import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, FileText, Captions, Video, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface TranscriptControlsProps {
  videoId: string;
  transcriptText: string;
  onSearch: (term: string) => void;
}

export function TranscriptControls({ videoId, transcriptText, onSearch }: TranscriptControlsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    onSearch(value);
  };

  const downloadTranscript = async (format: string) => {
    try {
      const response = await fetch("/api/transcript/download", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ videoId, format }),
      });

      if (!response.ok) {
        throw new Error("Download failed");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      a.download = `transcript_${videoId}.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast({
        title: "Success",
        description: `Transcript downloaded as ${format.toUpperCase()}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to download transcript",
        variant: "destructive",
      });
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(transcriptText);
      toast({
        title: "Success",
        description: "Transcript copied to clipboard!",
      });
    } catch (error) {
      toast({
        title: "Error", 
        description: "Failed to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" aria-hidden="true" />
            <Input
              type="text"
              placeholder="Search in transcript..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
              aria-label="Search transcript content"
            />
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadTranscript("txt")}
          >
            <FileText className="w-4 h-4 mr-2" />
            TXT
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadTranscript("srt")}
          >
            <Captions className="w-4 h-4 mr-2" />
            SRT
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadTranscript("vtt")}
          >
            <Video className="w-4 h-4 mr-2" />
            VTT
          </Button>
          <Button
            size="sm"
            onClick={copyToClipboard}
            className="bg-green-600 hover:bg-green-700 focus:bg-green-700 active:bg-green-800 text-white font-medium border-2 border-green-600 hover:border-green-700 focus:border-green-700 focus:ring-4 focus:ring-green-200 dark:focus:ring-green-900 transition-all duration-200"
            aria-label="Copy entire transcript to clipboard"
          >
            <Copy className="w-4 h-4 mr-2" aria-hidden="true" />
            Copy All
          </Button>
        </div>
      </div>
    </div>
  );
}
