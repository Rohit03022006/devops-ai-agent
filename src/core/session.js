import fs from "fs";
import { theme } from "../ui/theme.js";

export class SessionManager {
    constructor() {
        this.history = [];
        this.startTime = Date.now();
        this.messageCount = 0;
        this.commandCount = 0;
        this.successCount = 0;
    }

    addMessage(role, content) {
        this.history.push({ role, content, timestamp: new Date() });
        this.messageCount++;
    }

    getHistory() {
        return this.history;
    }

    getRecentHistory(limit = 10) {
        return this.history.slice(-limit);
    }

    getStats() {
        const duration = Math.floor((Date.now() - this.startTime) / 1000);
        return {
            duration: `${duration}s`,
            messages: this.messageCount,
            commands: this.commandCount,
            successRate: this.commandCount > 0 ? `${Math.round((this.successCount / this.commandCount) * 100)}%` : "N/A",
        };
    }

    saveSession(filename = `session_${Date.now()}.json`) {
        const data = {
            stats: this.getStats(),
            history: this.history,
        };
        fs.writeFileSync(filename, JSON.stringify(data, null, 2));
        return filename;
    }
}

export const session = new SessionManager();
