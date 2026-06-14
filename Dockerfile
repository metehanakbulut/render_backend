FROM node:18-bullseye-slim

# Install Python and FFmpeg for yt-dlp to work perfectly
RUN apt-get update && \
    apt-get install -y python3 python3-pip ffmpeg curl && \
    rm -rf /var/lib/apt/lists/*

# Install yt-dlp globally
RUN curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -o /usr/local/bin/yt-dlp && \
    chmod a+rx /usr/local/bin/yt-dlp

# Setup Node.js app
WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .

# Expose port
EXPOSE 3000

# Start server
CMD ["npm", "start"]
