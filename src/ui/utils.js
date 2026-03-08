import { theme } from "./theme.js";

export async function typeWriter(text, speed = 10) {
    for (let i = 0; i < text.length; i++) {
        process.stdout.write(text[i]);
        await new Promise((resolve) => setTimeout(resolve, speed));
    }
    process.stdout.write("\n");
}

export function formatBoxTitle(title, color = theme.primary) {
    return color.bold(` ${title} `);
}
