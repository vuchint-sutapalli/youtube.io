import { type VideoMetadata } from "@shared/schema";

interface VideoInfoProps {
  metadata: VideoMetadata;
}

export function VideoInfo({ metadata }: VideoInfoProps) {
  return (
    <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8 animate-slide-up">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-80 flex-shrink-0">
          <div className="relative">
            <img 
              src={metadata.thumbnail} 
              alt="Video thumbnail" 
              className="w-full rounded-lg shadow-md aspect-video object-cover"
            />
            <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-sm">
              {metadata.duration}
            </div>
          </div>
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
            {metadata.title}
          </h3>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <p>
              <i className="fas fa-user mr-2"></i>
              {metadata.channel}
            </p>
            <p>
              <i className="fas fa-eye mr-2"></i>
              {metadata.views}
            </p>
            <p>
              <i className="fas fa-calendar mr-2"></i>
              {metadata.publishDate}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
