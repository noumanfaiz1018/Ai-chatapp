# AI Chat Application

A modern AI-powered chatbot built with Node.js, Express.js, MongoDB, and Google Gemini. The application provides real-time AI conversations, conversation memory, multiple Gemini model options, and a professional user interface with light and dark themes.

## Features

- **AI-Powered Conversations:** Get intelligent responses using Google Gemini.
- **Conversation Memory:** Stores previous conversations in MongoDB to maintain conversational context.
- **Multiple AI Models:** Choose between Gemini 3.5 Flash-Lite and Gemini 3.8 Flash.
- **Real-Time Messaging:** Send messages and receive AI responses without reloading the page.
- **Markdown Support:** Displays AI responses with formatted Markdown.
- **Light and Dark Mode:** Switch between themes with saved user preference.
- **Responsive Interface:** Clean and modern chat interface.

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- EJS
- Fetch API
- Marked.js
- DOMPurify

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Vercel AI SDK
- Google Gemini API

## Project Structure

```text
ai-app/
│
├── public/
│   ├── global.css
│   └── markdown.css
│
├── views/
│   └── home.ejs
│
├── index.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

## Environment Variables

Create a `.env` file in the root directory and configure the following variables:

```env
AI_GATEWAY_API_KEY=your_vercel_api_key
GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key
MONGO_URI=your_mongodb_connection_string
```

**Note:** Never upload your actual `.env` file or API keys to GitHub.

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd ai-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file and add your API keys and MongoDB connection string.

### 5. Start the application

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

## Live Demo

Coming soon.

## Author

**Nouman Faiz**

BS Computer Science Student

## License

This project was developed as part of an academic assignment.