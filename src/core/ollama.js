import { OLLAMA_URL, MODEL } from "../../config.js";

export async function askLLMStreaming(messages, onChunk) {
    try {
        const response = await fetch(OLLAMA_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                model: MODEL,
                messages: messages,
                stream: true
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Ollama Error (${response.status}): ${errorText}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullContent = "";
        let buffer = "";

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");

            // Keep the last partial line in the buffer
            buffer = lines.pop();

            for (const line of lines) {
                if (!line.trim()) continue;
                try {
                    const json = JSON.parse(line);
                    if (json.message && json.message.content) {
                        const content = json.message.content;
                        fullContent += content;
                        if (onChunk) onChunk(content);
                    }
                    if (json.done) break;
                } catch (e) {
                    // If parsing fails, it might be a partial line, but we popped the last one
                    // So this shouldn't happen often unless there's internal line breaks in JSON
                }
            }
        }

        return fullContent;
    } catch (err) {
        throw new Error(`Ollama Streaming Error: ${err.message}`);
    }
}

export async function askLLM(messages) {
    return askLLMStreaming(messages);
}