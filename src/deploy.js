import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import path from "path";
import { REST, Routes } from "discord.js";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const commands = [];

const commandsPath = path.join(__dirname, "commands");

const commandFiles = fs
    .readdirSync(commandsPath)
    .filter(file => file.endsWith(".js"));

for (const file of commandFiles) {

    const command = await import(
        `./commands/${file}`
    );

    commands.push(
        command.default.data.toJSON()
    );
}

const rest = new REST({
    version: "10"
}).setToken(process.env.TOKEN);

(async () => {

    try {

        console.log(
            `Deploying ${commands.length} commands...`
        );

        await rest.put(
            Routes.applicationCommands(
                process.env.CLIENT_ID
            ),
            {
                body: commands
            }
        );

        console.log(
            "Slash Commands deployed."
        );

    } catch (error) {

        console.error(error);

    }

})();