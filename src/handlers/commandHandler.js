import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function loadCommands(client) {
    const commandsPath = path.join(
        __dirname,
        "..",
        "commands"
    );

    const commandFiles = fs
        .readdirSync(commandsPath)
        .filter(file => file.endsWith(".js"));

    for (const file of commandFiles) {
        try {
            const command = await import(
                `../commands/${file}`
            );

            client.commands.set(
                command.default.data.name,
                command.default
            );

            console.log(
                `Loaded command: ${command.default.data.name}`
            );
        } catch (error) {
            console.error(
                `Error loading command ${file}:`,
                error
            );
        }
    }
}