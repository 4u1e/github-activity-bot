import { EmbedBuilder } from "discord.js";

export function createCommitEmbed(commit) {
    return new EmbedBuilder()
        .setColor("Green")
        .setTitle("📦 New Commit")
        .setDescription(
            commit.commit.message
        )
        .addFields(
            {
                name: "Autor",
                value:
                    commit.author?.login ||
                    "Unknown",
                inline: true
            },
            {
                name: "SHA",
                value: commit.sha.slice(0, 7),
                inline: true
            }
        )
        .setURL(commit.html_url)
        .setTimestamp();
}

export function createPREmbed(pr) {
    return new EmbedBuilder()
        .setColor("Blue")
        .setTitle("🔀 Pull Request")
        .setDescription(pr.title)
        .addFields(
            {
                name: "User",
                value: pr.user.login,
                inline: true
            },
            {
                name: "Status",
                value: pr.state,
                inline: true
            }
        )
        .setURL(pr.html_url)
        .setTimestamp();
}

export function createIssueEmbed(issue) {
    return new EmbedBuilder()
        .setColor("Orange")
        .setTitle("🐛 Issue Update")
        .setDescription(issue.title)
        .addFields(
            {
                name: "User",
                value: issue.user.login,
                inline: true
            },
            {
                name: "State",
                value: issue.state,
                inline: true
            }
        )
        .setURL(issue.html_url)
        .setTimestamp();
}

export function createReleaseEmbed(release) {
    return new EmbedBuilder()
        .setColor("Purple")
        .setTitle("🚀 New Release")
        .setDescription(release.name || release.tag_name)
        .addFields(
            {
                name: "Version",
                value: release.tag_name,
                inline: true
            },
            {
                name: "Author",
                value: release.author?.login || "Unknown",
                inline: true
            }
        )
        .setURL(release.html_url)
        .setTimestamp();
}