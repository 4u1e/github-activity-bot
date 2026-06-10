import dotenv from "dotenv";
dotenv.config();

import {
    Client,
    Collection,
    GatewayIntentBits
} from "discord.js";

import { loadCommands } from "./handlers/commandHandler.js";
import { loadEvents } from "./handlers/eventHandler.js";

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
    ]
});

client.commands = new Collection();

await loadCommands(client);
await loadEvents(client);

client.login(process.env.TOKEN);