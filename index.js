#!/usr/bin/env node

import { askUser } from "./cli/prompt.js";
import { runAgent } from "./src/core/agent.js";
import { handleSlashCommand } from "./src/commands/router.js";
import { banners } from "./src/ui/banner.js";
import { theme } from "./src/ui/theme.js";
import { typeWriter } from "./src/ui/utils.js";
import boxen from "boxen";
import ora from "ora";
import chalk from "chalk";
import highlight from "cli-highlight";

async function main() {
    console.clear();

    // Display Stunning Welcome Banner
    console.log(banners.welcome());

    console.log(theme.gray("--------------------------------------------------------------"));
    console.log(theme.bold(" DevOps AI Agent | " + theme.primary("Qwen2.5-Coder") + " | " + theme.success("Secure Shell") + " | " + ("/help")));
    console.log(theme.gray("--------------------------------------------------------------\n"));

    function showGoodbye() {
        console.log("\n" + boxen(theme.success("Thank you for using DevOps AI Agent. Have a great day!"), {
            padding: 1,
            margin: 1,
            borderStyle: "round",
            borderColor: "cyan",
        }) + "\n");
    }

    // Handle Ctrl+C
    process.on("SIGINT", () => {
        showGoodbye();
        process.exit(0);
    });

    while (true) {
        const input = await askUser();

        if (!input || input.trim() === "") continue;

        if (input.toLowerCase() === "exit" || input.toLowerCase() === "quit") {
            showGoodbye();
            process.exit(0);
        }

        // Handle Slash Commands
        const commandResult = handleSlashCommand(input);
        if (commandResult !== null) {
            console.log("\n" + boxen(commandResult, {
                padding: 1,
                borderStyle: "round",
                borderColor: "magenta",
                title: theme.bold(theme.secondary(" System Info ")),
            }) + "\n");

            continue;
        }

        const spinner = ora({
            text: theme.info("Thinking..."),
            color: "blue"
        }).start();

        try {
            process.stdout.write("\n" + theme.bold(theme.primary(" AI Response: ")) + "\n");

            let fullResponse = "";
            const executionResult = await runAgent(input, (token) => {
                if (spinner.isSpinning) spinner.stop();
                process.stdout.write(token);
                fullResponse += token;
            });

            if (spinner.isSpinning) spinner.stop();
            process.stdout.write("\n");

            if (executionResult) {
                console.log("\n" + boxen(executionResult, {
                    padding: 1,
                    borderStyle: "round",
                    borderColor: "cyan",
                    title: theme.bold(theme.success(" Execution Result ")),
                }) + "\n");
            }


        } catch (err) {
            if (spinner.isSpinning) spinner.stop();
            spinner.fail(theme.error("Intelligence Gap Detected"));
            console.error(theme.error("\nReason:"), err.message);
        }
    }
}

main().catch(err => {
    console.error(chalk.red("FATAL ERROR:"), err);
});