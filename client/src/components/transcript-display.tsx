import { useState, useMemo } from "react";
import { type TranscriptSegment } from "@shared/schema";

interface TranscriptDisplayProps {
  segments: TranscriptSegment[];
  searchTerm: string;
}

export function TranscriptDisplay({ segments, searchTerm }: TranscriptDisplayProps) {
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null);

  const filteredSegments = useMemo(() => {
    if (!searchTerm) return segments;
    
    return segments.filter(segment =>
      segment.text.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [segments, searchTerm]);

  const highlightSearchTerm = (text: string, term: string) => {
    if (!term) return text;
    
    const regex = new RegExp(`(${term})`, "gi");
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 dark:bg-yellow-600 rounded px-1">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  const handleSegmentClick = (timestamp: string) => {
    setSelectedSegment(timestamp);
    // In a real implementation, this would seek to the video timestamp
    console.log("Seeking to timestamp:", timestamp);
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Transcript
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Click on timestamps to navigate
        </p>
        {searchTerm && (
          <p className="text-sm text-blue-600 dark:text-blue-400 mt-1" role="status" aria-live="polite">
            Found {filteredSegments.length} result{filteredSegments.length !== 1 ? 's' : ''} for "{searchTerm}"
          </p>
        )}
      </div>
      
      <div className="max-h-96 overflow-y-auto p-6 space-y-4">
        {filteredSegments.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            {searchTerm ? "No results found" : "No transcript available"}
          </div>
        ) : (
          filteredSegments.map((segment) => (
            <div
              key={segment.timestamp}
              className={`flex gap-4 p-3 rounded-lg transition-colors duration-200 cursor-pointer ${
                selectedSegment === segment.timestamp
                  ? "bg-youtube-blue/10 dark:bg-youtube-blue/20"
                  : "hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
              onClick={() => handleSegmentClick(segment.timestamp)}
            >
              <button 
                className="text-blue-600 hover:text-blue-700 focus:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 dark:focus:text-blue-300 font-mono text-sm font-semibold flex-shrink-0 min-w-16 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 rounded px-1"
                aria-label={`Jump to ${segment.timestamp}`}
              >
                {segment.timestamp}
              </button>
              <p className="text-gray-700 dark:text-gray-300 transcript-text">
                {highlightSearchTerm(segment.text, searchTerm)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
