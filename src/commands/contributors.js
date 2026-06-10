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
        .setName("contributors")
        .setDescription("Top Contributors eines Repos")
        .addStringOption(option =>
            option
                .setName("repository")
                .setDescription("owner/repo")
                .setRequired(true)
        ),

    async execute(interaction) {

        const repo = interaction.options.getString("repository");

        const res = await axios.get(
            `https://api.github.com/repos/${repo}/contributors`
        ).catch(() => null);

        if (!res) {
            const container = new ContainerBuilder()
                .addTextDisplayComponents(
                    new TextDisplayBuilder()
                        .setContent("❌ **Keine Contributors gefunden.**")
                );

            return interaction.reply({
                components: [container],
                flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
            });
        }

        const top = res.data.slice(0, 10);

        const lines = top
            .map((c, i) => `**#${i + 1}** ${c.login} — ${c.contributions} commits`)
            .join("\n");

        const container = new ContainerBuilder()
            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent(`## 🏆 Top Contributors: \`${repo}\``)
            )
            .addSeparatorComponents(
                new SeparatorBuilder()
                    .setDivider(true)
                    .setSpacing(SeparatorSpacingSize.Small)
            )
            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent(lines)
            );

        await interaction.reply({
            components: [container],
            flags: MessageFlags.IsComponentsV2
        });
    }
};