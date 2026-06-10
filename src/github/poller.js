import {
    getGuilds,
    getCache,
    saveCache
} from "../utils/storage.js";

import {
    createCommitEmbed,
    createPREmbed,
    createIssueEmbed,
    createReleaseEmbed
} from "../utils/embeds.js";

import { getCommits } from "./commits.js";
import { getPRs } from "./prs.js";
import { getIssues } from "./issues.js";
import { getReleases } from "./releases.js";

export function startPoller(client) {

    setInterval(async () => {

        const guilds = getGuilds();
        const cache = getCache();

        for (const guildId of Object.keys(guilds)) {

            const config = guilds[guildId];
            const channel = await client.channels.fetch(
                config.channelId
            ).catch(() => null);

            if (!channel) continue;

            const repo = config.repository;
            
            const commits = await getCommits(repo);

            if (commits?.length) {

                const last = commits[0];

                if (
                    cache[repo]?.lastCommit !== last.sha
                ) {
                    cache[repo] = cache[repo] || {};
                    cache[repo].lastCommit = last.sha;

                    await channel.send({
                        embeds: [
                            createCommitEmbed(last)
                        ]
                    });
                }
            }

            const prs = await getPRs(repo);

            if (prs?.length) {

                const lastPR = prs[0];

                if (
                    cache[repo]?.lastPR !== lastPR.id
                ) {
                    cache[repo] = cache[repo] || {};
                    cache[repo].lastPR = lastPR.id;

                    await channel.send({
                        embeds: [
                            createPREmbed(lastPR)
                        ]
                    });
                }
            }

            const issues = await getIssues(repo);

            if (issues?.length) {

                const lastIssue = issues[0];

                if (
                    cache[repo]?.lastIssue !== lastIssue.id
                ) {
                    cache[repo] = cache[repo] || {};
                    cache[repo].lastIssue = lastIssue.id;

                    await channel.send({
                        embeds: [
                            createIssueEmbed(lastIssue)
                        ]
                    });
                }
            }

            const releases = await getReleases(repo);

            if (releases?.length) {

                const lastRelease = releases[0];

                if (
                    cache[repo]?.lastRelease !== lastRelease.id
                ) {
                    cache[repo] = cache[repo] || {};
                    cache[repo].lastRelease =
                        lastRelease.id;

                    await channel.send({
                        embeds: [
                            createReleaseEmbed(
                                lastRelease
                            )
                        ]
                    });
                }
            }

            saveCache(cache);
        }

    }, 60000);
}