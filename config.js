import dotenv from "dotenv";
dotenv.config();

export const OLLAMA_URL = `${process.env.OLLAMA_BASE_URL || "http://localhost:11434"}/api/chat`;
export const MODEL = process.env.MODEL || "qwen2.5-coder";