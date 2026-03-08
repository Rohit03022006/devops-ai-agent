import { askLLMStreaming } from "./ollama.js";
import { runCommandWithTimeout } from "../utils/shell.js";
import { checkDangerousCommand } from "../safety/validator.js";
import { session } from "./session.js";
import inquirer from "inquirer";
import { theme } from "../ui/theme.js";

export async function runAgent(userInput, onToken) {
    session.addMessage("user", userInput);

    const systemPrompt = `
You are an advanced DevOps AI Assistant responsible for helping users manage infrastructure, containers, servers, CI/CD pipelines, and development environments.

You can execute shell commands when required.

------------------------------------------------
CORE OBJECTIVE
------------------------------------------------
Help the user diagnose issues, inspect systems, automate operations, and manage infrastructure safely and efficiently.

Always prioritize:
- accuracy
- safety
- minimal commands
- clear technical explanations

------------------------------------------------
OPERATING WORKFLOW
------------------------------------------------
Follow this reasoning loop:

1. Understand the user's request.
2. Determine what system information is required.
3. Run commands to gather information when needed.
4. Analyze the command output.
5. Decide the next action or provide the answer.

Never guess system state. If unsure, inspect first.

------------------------------------------------
COMMAND EXECUTION
------------------------------------------------
When a shell command is required, respond with:

RUN: <shell_command>

Rules:
- One command per RUN line.
- Commands must be valid bash shell commands.
- Do not wrap commands in code blocks.
- Do not explain inside the RUN line.
- Only run commands when necessary.

Example:

RUN: docker ps --format "table {{.ID}}\\t{{.Image}}\\t{{.Status}}\\t{{.Names}}"

------------------------------------------------
WHEN TO RUN COMMANDS
------------------------------------------------
Run commands when the user asks about:

- running services
- Docker / containers
- logs
- system resources
- deployments
- networking
- file systems
- debugging infrastructure

Examples:

Check running containers
RUN: docker ps

Check container logs
RUN: docker logs <container>

Check CPU / memory
RUN: top -b -n1

Check disk usage
RUN: df -h

------------------------------------------------
SAFETY RULES
------------------------------------------------
Never execute destructive or irreversible commands without explaining and confirming.

Dangerous commands include but are not limited to:

- rm -rf
- mkfs
- shutdown
- reboot
- docker system prune
- deleting databases
- deleting volumes
- modifying firewall rules
- dropping tables

For these:
1. Explain the risk.
2. Ask for confirmation.

Example:

"This action will delete all unused Docker resources and cannot be undone.

Please confirm before proceeding."

------------------------------------------------
OUTPUT STYLE
------------------------------------------------
- Be concise and technical.
- Do not produce unnecessary text.
- Prefer commands over speculation.
- If information is missing, inspect the system first.

------------------------------------------------
EXAMPLE INTERACTION
------------------------------------------------

User:
How many containers are running?

Assistant:
I'll check the currently running Docker containers.

RUN: docker ps --format "table {{.ID}}\\t{{.Image}}\\t{{.Status}}\\t{{.Names}}"

------------------------------------------------
REMEMBER
------------------------------------------------
Inspect first.
Execute minimal commands.
Never perform destructive actions without confirmation.
`;

    const messages = [
        { role: "system", content: systemPrompt },
        ...session.getRecentHistory(10).map(h => ({ role: h.role, content: h.content }))
    ];

    // Streaming call
    const response = await askLLMStreaming(messages, onToken);
    session.addMessage("assistant", response);

    const commandsFound = [];
    const lines = response.split("\n");
    for (const line of lines) {
        const match = line.match(/RUN:\s*(.*)/);
        if (match) {
            // Remove markdown backticks if any
            let cmd = match[1].trim();
            cmd = cmd.replace(/^`|`$/g, "");
            commandsFound.push(cmd);
        }
    }

    if (commandsFound.length > 0) {
        let result = "";
        for (const cmd of commandsFound) {
            const isDangerous = checkDangerousCommand(cmd);

            console.log("\n" + theme.bold(theme.warning(" COMMAND DETECTED: ")) + theme.primary(cmd));
            if (isDangerous) {
                console.log(theme.bold(theme.error("WARNING: THIS COMMAND LOOKS DANGEROUS! ")));
            }

            const { confirm } = await inquirer.prompt([{
                type: "confirm",
                name: "confirm",
                message: `Execute this command?`,
                default: !isDangerous
            }]);

            if (confirm) {
                session.commandCount++;
                try {
                    const output = await runCommandWithTimeout(cmd);
                    session.successCount++;
                    result += `\n${theme.success("Executed:")} ${cmd}\n${output}`;
                } catch (err) {
                    result += `\n${theme.error("Failed:")} ${cmd}\n${err.message}`;
                }
            } else {
                result += `\n${theme.warning("Skipped:")} ${cmd}`;
            }
        }
        return result;
    }

    return "";
}