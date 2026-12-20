
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

const chatSchema = new mongoose.Schema(
    {
        user_prompt: {
            type: String,
            required: true,
            trim: true
        },
        ai_response: {
            type: String,
            trim: true
        }
    },
    { timestamps: true }
);

const Chat = mongoose.model("chat", chatSchema);

// Display chat history
app.get("/", async (req, res) => {
    try {
        const chats = await Chat.find().sort({ createdAt: 1 });
        res.render("home", { chats });
    } catch (error) {
        console.error("HOME ERROR:", error);
        res.status(500).send("Unable to load chats.");
    }
});

// Receive a message without redirecting the page
app.post("/new", async (req, res) => {
    try {
        const prompt = req.body.prompt?.trim();

        if (!prompt) {
            return res.status(400).json({
                error: "Please enter a message."
            });
        }

        const availableModels = [
            "gemini-3.5-flash-lite",
            "gemini-3.8-flash"
        ];

        const selectedModel = availableModels.includes(req.body.model)
            ? req.body.model
            : "gemini-3.5-flash-lite";

        console.log("Message received");
        console.log("Selected model:", selectedModel);

        // Get previous conversations from MongoDB
        const previousChats = await Chat.find().sort({ createdAt: 1 });

        const messages = [];

        previousChats.forEach(chat => {
            messages.push({
                role: "user",
                content: chat.user_prompt
            });

            messages.push({
                role: "assistant",
                content: chat.ai_response
            });
        });

        // Add the new message
        messages.push({
            role: "user",
            content: prompt
        });

        // Generate AI response
        const { text } = await generateText({
            model: google(selectedModel),

            system: `You are a helpful and friendly AI assistant.
Answer questions accurately and clearly.
Explain difficult concepts in simple language.
Give beginner-friendly examples when necessary.
Be polite, professional, and supportive.
Keep answers relevant to the user's question.`,

            messages: messages
        });

        // Save conversation in MongoDB
        await Chat.create({
            user_prompt: prompt,
            ai_response: text
        });

        console.log("Response generated and saved");

        // Send response to the browser
        res.json({
            user_prompt: prompt,
            ai_response: text
        });

    } catch (error) {
        console.error("CHAT ERROR:", error);

        res.status(500).json({
            error: "Something went wrong while generating the response."
        });
    }
});

function runApp() {
    app.listen(3000, () => {
        console.log("Server is running at: http://localhost:3000");
    });
}

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to the database.");
        runApp();
    })
    .catch(error => {
        console.error("Database connection error:", error);
    });
