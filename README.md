# StreamNaija

![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![Next.js](https://img.shields.io/badge/Next.js-Frontend-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-brightgreen)
![Socket.IO](https://img.shields.io/badge/Socket.IO-Realtime-black)
![FFmpeg](https://img.shields.io/badge/FFmpeg-Streaming-orange)
![License](https://img.shields.io/badge/License-MIT-blue)

A modern full-stack livestreaming platform inspired by Twitch, Kick, Netflix, and YouTube Live.

StreamNaija combines realtime livestreaming, creator tools, RTMP infrastructure, HLS playback, and realtime chat into a single platform.

---

# Features

## Authentication

- JWT Login/Register
- Persistent Authentication
- Protected Routes
- Role-Based Authorization

## Creator Dashboard

- Creator profile dashboard
- Stream key management
- OBS setup guide
- Quick stream actions
- Platform status monitoring
- Collapsible creator sidebar

## Live Streaming

- RTMP ingest server
- OBS integration
- FFmpeg transcoding
- HLS playback
- Dynamic livestream pages
- Live channel discovery
- Active stream tracking
- Viewer count system

## Realtime Features

- Socket.IO live chat
- Stream-based chat rooms
- Realtime messaging
- Live viewer updates

## Frontend Experience

- Modern Next.js UI
- Responsive layouts
- Creator platform design
- Live stream cards
- Hero landing section
- Sidebar navigation
- Smooth transitions
- Dark themed interface

---

# Why I Built StreamNaija

I wanted to explore how platforms like Twitch, Netflix, Kick, and YouTube Live handle:

- livestream infrastructure
- realtime communication
- media transcoding
- viewer tracking
- websocket systems
- creator workflows
- video delivery pipelines

This project helped me learn full-stack architecture, realtime systems engineering, streaming infrastructure, RTMP/HLS workflows, and scalable frontend/backend integration using Node.js, Socket.IO, FFmpeg, MongoDB, and Next.js.

---

# Screenshots

## Homepage

![Homepage](./screenshots/home.png)

---

## Creator Dashboard

![Dashboard](./screenshots/dashboard.png)

---

## OBS Streaming Setup

![Go Live](./screenshots/golive.png)

---

## Live Streaming + Chat

![Live Chat](./screenshots/livechat.png)

---

# Tech Stack

## Frontend

- Next.js 16
- React
- Tailwind CSS
- Axios
- HLS.js
- Socket.IO Client
- Lucide React

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Socket.IO
- Node Media Server
- FFmpeg

## Streaming Technologies

- RTMP
- HLS
- OBS Studio

---

# System Architecture

```text
Creator
   ↓
OBS Studio
   ↓
RTMP Server
   ↓
Node Media Server
   ↓
FFmpeg Transcoding
   ↓
HLS (.m3u8 + .ts)
   ↓
Next.js Frontend
   ↓
Viewers
```

---

# Realtime Architecture

```text
Viewer
   ↓
Socket.IO Client
   ↓
Socket.IO Server
   ↓
Join Stream Room
   ↓
Realtime Live Chat
```

---

# Project Structure

```text
streamnaija-api/
│
├── streamnaija-frontend/
│
├── controllers/
├── middleware/
├── models/
├── routes/
├── sockets/
├── media/
├── screenshots/
│
├── server.js
├── package.json
└── README.md
```

---

# API Endpoints

## Authentication

### Register

```http
POST /api/auth/register
```

### Login

```http
POST /api/auth/login
```

---

## Live Streaming

### Get Live Channels

```http
GET /api/live/channels
```

### Get Stream Key

```http
GET /api/stream/key
```

---

# Frontend Pages

## Home Page

- Featured livestreams
- Live channel discovery
- Creator stream cards

## Dashboard

- Stream key display
- Platform status
- Quick creator actions

## Go Live

- OBS setup instructions
- RTMP server info
- Stream key copy feature

## Live Stream Page

- HLS video playback
- Realtime live chat
- Live viewer experience

---

# Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/streamnaija.git
```

---

# Backend Setup

```bash
cd streamnaija-api
npm install
npm run dev
```

Server runs on:

```text
http://localhost:5000
```

---

# Frontend Setup

```bash
cd streamnaija-frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```

---

# Environment Variables

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
```

---

# OBS Setup

Use these settings in OBS Studio:

## Server

```text
rtmp://127.0.0.1:1945/live
```

## Stream Key

Use your generated stream key from the dashboard.

---

# Example HLS Playback

```text
http://127.0.0.1:8001/live/YOUR_STREAM_KEY/index.m3u8
```

---

# Future Improvements

- Stream thumbnails from live video
- Mobile sidebar drawer
- Creator analytics dashboard
- Notifications system
- Stream recording
- Donations / Super Chats
- Cloud deployment
- CDN integration
- Stream moderation tools
- Recommendation system

---

# Setup Notes

Before pushing to GitHub, create a `.gitignore` file:

```gitignore
node_modules
.env
.next
media
uploads
```

Never upload secret keys, media files, or node_modules.

---

# Author

Built by Paul Isibor

---

# License

MIT