# YouTube Transcript Downloader

A modern, accessible web application that allows users to download and view transcripts from YouTube videos. Built with React, TypeScript, Tailwind CSS, and Express.js.

## Features

- 🎥 **YouTube URL Processing** - Supports multiple YouTube URL formats
- 📝 **Transcript Viewing** - Clean, searchable transcript display with timestamps
- 🔍 **Search Functionality** - Full-text search through transcript content
- 📥 **Multiple Download Formats** - Download transcripts as TXT, SRT, or VTT files
- 🎨 **Modern UI** - Responsive design with dark/light theme support
- ♿ **Accessibility** - WCAG AA compliant with keyboard navigation and screen reader support
- 📱 **Mobile-First** - Optimized for all device sizes

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Shadcn/UI** components built on Radix UI
- **TanStack React Query** for state management
- **Wouter** for lightweight routing

### Backend
- **Express.js** with TypeScript
- **Zod** for schema validation
- **In-memory storage** for development

## Prerequisites

Make sure you have the following installed on your system:

- **Node.js** (v18 or higher)
- **npm** or **yarn**

## Local Setup Instructions

### 1. Clone/Download the Project

If you downloaded from Replit, extract the zip file. If cloning:
```bash
git clone <your-repo-url>
cd youtube-transcript-downloader
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

**For Unix/Linux/Mac:**
```bash
npm run dev
```

**For Windows (if npm run dev doesn't work):**
```bash
# Option 1: Build first, then run
npx vite build
npx tsx server/index.ts

# Option 2: Run frontend and backend separately (recommended for development)
# Terminal 1 - Frontend:
npx vite --host 0.0.0.0

# Terminal 2 - Backend:
npx tsx server/index.ts
```

This will start both the Express backend server and the Vite frontend development server. The application will be available at:

- **Frontend**: http://localhost:5173 (or the port shown in terminal)
- **Backend API**: http://localhost:5000

### 4. Open in Browser

Navigate to the frontend URL shown in your terminal (usually http://localhost:5173) to start using the application.

## Usage

1. **Enter YouTube URL**: Paste any YouTube video URL in the input field
2. **View Transcript**: The app will fetch and display the video metadata and transcript
3. **Search**: Use the search box to find specific content within the transcript
4. **Download**: Choose from TXT, SRT, or VTT formats to download the transcript
5. **Copy**: Use the "Copy All" button to copy the entire transcript to your clipboard

### Supported YouTube URL Formats

- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `http://youtube.com/watch?v=VIDEO_ID` (with or without www)

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utility functions and configurations
│   │   └── pages/          # Page components
│   └── index.html
├── server/                 # Backend Express application
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API route definitions
│   ├── storage.ts         # Data storage interface
│   └── vite.ts            # Vite integration
├── shared/                 # Shared TypeScript types and schemas
│   └── schema.ts
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server (both frontend and backend)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run type-check` - Run TypeScript type checking

## API Endpoints

### POST `/api/transcript`
Fetch transcript for a YouTube video.

**Request Body:**
```json
{
  "url": "https://www.youtube.com/watch?v=VIDEO_ID"
}
```

**Response:**
```json
{
  "videoId": "VIDEO_ID",
  "metadata": {
    "id": "VIDEO_ID",
    "title": "Video Title",
    "channel": "Channel Name",
    "duration": "12:34",
    "views": "1.2M views",
    "publishDate": "Published 2 days ago",
    "thumbnail": "https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg"
  },
  "segments": [
    {
      "timestamp": "00:15",
      "start": 15,
      "duration": 30,
      "text": "Transcript text..."
    }
  ],
  "rawText": "Complete transcript text..."
}
```

### POST `/api/transcript/download`
Download transcript in specified format.

**Request Body:**
```json
{
  "videoId": "VIDEO_ID",
  "format": "txt" | "srt" | "vtt"
}
```

## Customization

### Themes
The app supports light and dark themes. Theme preferences are automatically saved to localStorage.

### Colors
YouTube-inspired colors are defined in `client/src/index.css`. You can customize:
- `--youtube-red`: Primary red color
- `--youtube-blue`: Primary blue color
- `--dark-bg`: Dark theme background
- `--dark-card`: Dark theme card background

## Development Notes

- **Hot Module Replacement**: Changes to frontend code will automatically reload
- **API Development**: Backend changes require manual server restart
- **Type Safety**: Shared schemas in `/shared/schema.ts` ensure type consistency
- **Mock Data**: Currently uses mock transcript data for demonstration

## Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
For production deployment, you may need to set:
- `NODE_ENV=production`
- Custom port via `PORT` environment variable

## Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Accessibility Features

- Keyboard navigation support
- Screen reader compatibility
- WCAG AA compliant color contrast
- Focus indicators for all interactive elements
- Semantic HTML structure
- ARIA labels and descriptions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Kill process using port 5000
lsof -ti:5000 | xargs kill -9
```

**Dependencies not installing:**
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors:**
```bash
# Run type checking
npm run type-check
```

## Support

If you encounter any issues or have questions, please check the troubleshooting section above or create an issue in the repository.