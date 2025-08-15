import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { UrlInput } from "@/components/url-input";
import { VideoInfo } from "@/components/video-info";
import { TranscriptControls } from "@/components/transcript-controls";
import { TranscriptDisplay } from "@/components/transcript-display";
import { useToast } from "@/hooks/use-toast";
import { fetchTranscript } from "@/lib/youtube";
import { type TranscriptData } from "@shared/schema";
import { Loader2 } from "lucide-react";

export default function Home() {
  const [transcriptData, setTranscriptData] = useState<TranscriptData | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const fetchTranscriptMutation = useMutation({
    mutationFn: fetchTranscript,
    onSuccess: (data) => {
      setTranscriptData(data);
      toast({
        title: "Success",
        description: "Transcript fetched successfully!",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to fetch transcript",
        variant: "destructive",
      });
    },
  });

  const handleUrlSubmit = (url: string) => {
    fetchTranscriptMutation.mutate(url);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <UrlInput 
          onSubmit={handleUrlSubmit}
          isLoading={fetchTranscriptMutation.isPending}
        />

        {fetchTranscriptMutation.isPending && (
          <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 mb-8 text-center">
            <div className="animate-pulse">
              <Loader2 className="w-8 h-8 animate-spin text-youtube-blue mx-auto mb-4" />
              <p className="text-lg text-gray-600 dark:text-gray-400">Processing transcript...</p>
              <div className="mt-4 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-youtube-blue h-2 rounded-full transition-all duration-300 w-2/3"></div>
              </div>
            </div>
          </div>
        )}

        {transcriptData && (
          <>
            <VideoInfo metadata={transcriptData.metadata} />
            
            <TranscriptControls 
              videoId={transcriptData.videoId}
              transcriptText={transcriptData.rawText}
              onSearch={handleSearch}
            />
            
            <TranscriptDisplay 
              segments={transcriptData.segments}
              searchTerm={searchTerm}
            />
          </>
        )}

      </div>
    </div>
  );
}
