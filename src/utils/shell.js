import { exec } from "child_process";
import { getSafeTimeout } from "../safety/validator.js";

export function runCommandWithTimeout(cmd) {
    const timeout = getSafeTimeout();

    return new Promise((resolve, reject) => {
        const process = exec(cmd, (error, stdout, stderr) => {
            if (error) {
                if (error.killed) return reject(new Error(`Command timed out after ${timeout / 1000}s`));
                return reject(new Error(stderr || stdout || error.message));
            }
            resolve(stdout);
        });

        setTimeout(() => {
            if (!process.killed) process.kill();
        }, timeout);
    });
}