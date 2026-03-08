# DevOps AI Agent

An intelligent, terminal-based DevOps workspace powered by **Ollama** and **Qwen2.5-Coder**. This agent helps you manage infrastructure, inspect systems, and automate DevOps tasks with a professional and safe terminal interface.
## Screenshots

![alt text](image.png)

## Features

### Stunning CLI UI
- **Professional Banners**: Gradient ASCII art banners on startup.
- **Rich Formatting**: All responses and system info are wrapped in sleek, styled boxes.
- **Real-time Feedback**: Streaming responses (token-by-token) for a fast, interactive feel.
- **Themed UI**: Consistent color-coding for status, warnings, and errors.

### Intelligent Agentic Logic
- **Context-Aware**: Maintains conversation history for multi-step troubleshooting.
- **Auto-Command Extraction**: Detects and extracts shell commands from AI responses.
- **Smart Planning**: The agent analyzes requirements before suggesting actions.

### Safety & Security
- **Dangerous Command Detection**: Heuristic engine flags high-risk patterns (e.g., `rm -rf`, `mkfs`).
- **Interactive Confirmation**: Every command requires explicit user approval before execution.
- **Execution Guard**: 30-second timeout protection prevents hanging processes.

### Command System
- `/help`: Show interactive help menu.
- `/stats`: Display session metrics (duration, message count, success rate).
- `/history`: View recent conversation logs.
- `/save`: Export the session and history to a JSON file.
- `/model`: View AI model and connection status.
- `/clear`: Clear the terminal screen.
- `/banner`: Redisplay the welcome artwork.

---

##  Prerequisites

1.  **Node.js**: v18 or higher (v25 recommended for best performance).
2.  **Ollama**: Install from [ollama.com](https://ollama.com).
3.  **Model**: Pull the recommended model:
    ```bash
    ollama pull qwen2.5-coder
    ```

---

## 📦 Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd devops-ai-agent
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up environment variables**:
    Create a `.env` file in the root directory:
    ```env
    OLLAMA_BASE_URL=http://localhost:11434
    MODEL=qwen2.5-coder
    ```

---

## 🏃 Usage

Start the agent:
```bash
npm start
```

Or run directly with Node:
```bash
node index.js
```

### Example Prompts
- "How many Docker containers are currently running?"
- "Check the last 20 lines of logs for the 'nginx' container."
- "What is the CPU and memory usage on this system?"
- "Help me find all files larger than 100MB in the home directory."

---

## 📂 Project Structure

- `src/core/`: Agent logic, Ollama integration, and session management.
- `src/ui/`: Themes, banners, and CLI formatting utilities.
- `src/safety/`: Dangerous command detection and safety heuristics.
- `src/commands/`: Slash command handlers (`/help`, `/stats`, etc.).
- `src/utils/`: Shell execution and process management.

---

## 🔒 Security Policy

This tool executes shell commands on your local machine. 
- **Always** review the command before confirming execution.
- Use in a **trusted environment**.
- Local AI model execution ensures no data leaves your machine.
