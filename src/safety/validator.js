import { theme } from "../ui/theme.js";

const DANGEROUS_PATTERNS = [
    /rm\s+-rf\s+\//,
    /rm\s+-rf\s+\*/,
    /mkfs/,
    />\s*\/dev\/sd/,
    /dd\s+if=/,
    /:(){:|:&};:/, // Fork bomb
    /mv\s+.*\s+\/dev\/null/,
    /shutdown\s+-h\s+now/,
    /reboot/,
];

export function checkDangerousCommand(command) {
    for (const pattern of DANGEROUS_PATTERNS) {
        if (pattern.test(command)) {
            return true;
        }
    }
    return false;
}

export function getSafeTimeout() {
    return 30000; // 30 seconds
}
