import {
    SlashCommandBuilder,
    ContainerBuilder,
    TextDisplayBuilder,
    SeparatorBuilder,
    SeparatorSpacingSize,
    MessageFlags
} from "discord.js";
import axios from "axios";

export default {
    data: new SlashCommandBuilder()
        .setName("stats")
        .setDescription("Zeigt GitHub Repo Statistiken")
        .addStringOption(option =>
            option
                .setName("repository")
                .setDescription("owner/repo")
                .setRequired(true)
        ),

    async execute(interaction) {

        const repo = interaction.options.getString("repository");

        const res = await axios.get(
            `https://api.github.com/repos/${repo}`
        ).catch(() => null);

        if (!res) {
            const container = new ContainerBuilder()
                .addTextDisplayComponents(
                    new TextDisplayBuilder()
                        .setContent("❌ **Repository nicht gefunden.**")
                );

            return interaction.reply({
                components: [container],
                flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
            });
        }

        const d = res.data;

        const container = new ContainerBuilder()
            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent(`## 📊 \`${repo}\` Stats`)
            )
            .addSeparatorComponents(
                new SeparatorBuilder()
                    .setDivider(true)
                    .setSpacing(SeparatorSpacingSize.Small)
            )
            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent(
                        `⭐ **Stars:** ${d.stargazers_count}\n` +
                        `🍴 **Forks:** ${d.forks_count}\n` +
                        `🐛 **Issues:** ${d.open_issues_count}\n` +
                        `👀 **Watchers:** ${d.watchers_count}\n` +
                        `💻 **Sprache:** ${d.language ?? "Unbekannt"}`
                    )
            );

        await interaction.reply({
            components: [container],
            flags: MessageFlags.IsComponentsV2
        });
    }
};