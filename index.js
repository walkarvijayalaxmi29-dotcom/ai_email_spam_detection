
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from "node:readline/promises";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("==============================");
console.log("   AI EMAIL SECURITY CHECKER");
console.log("==============================");
console.log("Type exit to stop.\n");

async function chat() {

    while (true) {

        const question = await rl.question("Enter email content: ");

        if (question.trim().toLowerCase() === "exit") {
            console.log("Bot: Goodbye!");
            break;
        }

        if (!question.trim()) {
            continue;
        }

        const interaction = await ai.interactions.create({
            model: "gemini-3.1-flash-lite",

            input: `Analyze this email and classify it as SPAM, PHISHING, or LEGITIMATE. Give the risk level (Low/Medium/High), 3 reasons, and a recommended action.

Email: ${question}`
        });

        console.log("\n===== EMAIL ANALYSIS =====\n");
        console.log(interaction.output_text);
        console.log("\n==========================\n");
    }

    rl.close();
}

chat();
