import { theme } from "../ui/theme.js";
import { session } from "../core/session.js";
import boxen from "boxen";
import { banners } from "../ui/banner.js"; 

export const commands = {
    "/help": {
        desc: "Show this help menu",
        handler: () => {
            let helpText = "Available Commands:\n\n";
            for (const [cmd, info] of Object.entries(commands)) {
                helpText += `${theme.primary(cmd.padEnd(10))} - ${info.desc}\n`;
            }
            return helpText;
        }
    },
    "/stats": {
        desc: "Show session statistics",
        handler: () => {
            const stats = session.getStats();
            return `Session Quality Metrics:\n\n` +
                `Duration: ${theme.success(stats.duration)}\n` +
                `Messages: ${theme.success(stats.messages)}\n` +
                `Commands: ${theme.success(stats.commands)}\n` +
                `Success:  ${theme.success(stats.successRate)}`;
        }
    },
    "/clear": {
        desc: "Clear the terminal screen",
        handler: () => {
            console.clear();
            return "Screen cleared.";
        }
    },
    "/history": {
        desc: "View recent conversation history",
        handler: () => {
            return session.getHistory().map(h =>
                `${theme.dim(`[${h.timestamp.toLocaleTimeString()}]`)} ${theme.bold(h.role.toUpperCase())}: ${h.content.substring(0, 50)}...`
            ).join("\n");
        }
    },
    "/save": {
        desc: "Save session to JSON",
        handler: () => {
            const file = session.saveSession();
            return `Session successfully exported to: ${theme.success(file)}`;
        }
    },
    "/banner": {
        desc: "Redisplay the welcome banner",
        handler: () => {
            return banners.welcome();
        }
    },
    "/model": {
        desc: "Show AI model information",
        handler: () => {
            return `Model: ${theme.primary("qwen2.5-coder")}\nProvider: ${theme.primary("Ollama")}\nStatus: ${theme.success("Connected")}`;
        }
    }
};

export function handleSlashCommand(input) {
    const cmd = input.split(" ")[0];
    if (commands[cmd]) {
        return commands[cmd].handler();
    }
    return null;
}
