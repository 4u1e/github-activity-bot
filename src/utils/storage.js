import fs from "fs";
import path from "path";

const guildPath = path.join(
    process.cwd(),
    "src/data/guilds.json"
);

const cachePath = path.join(
    process.cwd(),
    "src/data/cache.json"
);

export function getGuilds() {
    if (!fs.existsSync(guildPath)) {
        fs.writeFileSync(guildPath, "{}");
    }

    return JSON.parse(
        fs.readFileSync(guildPath, "utf-8")
    );
}

export function saveGuilds(data) {
    fs.writeFileSync(
        guildPath,
        JSON.stringify(data, null, 2)
    );
}

export function getCache() {
    if (!fs.existsSync(cachePath)) {
        fs.writeFileSync(cachePath, "{}");
    }

    return JSON.parse(
        fs.readFileSync(cachePath, "utf-8")
    );
}

export function saveCache(data) {
    fs.writeFileSync(
        cachePath,
        JSON.stringify(data, null, 2)
    );
}