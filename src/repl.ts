import { State } from './state.js';

export function cleanInput(input: string): string[] {
    return input.toLowerCase().replace(/\s+/g, ' ').trim().split(" ");
}

export async function startREPL(state: State) {

    state.readLine.prompt();
    state.readLine.on("line", async (line) => {

        const cleanText = cleanInput(line);
        if (cleanText.length > 0) {
            const cmd = state.commands[cleanText[0]];
            if (cmd) {
                await cmd.callback(state, ...cleanText.slice(1));
            } else {
                console.log("Unknown command")
            }
        }
        state.readLine.prompt();
    })
}