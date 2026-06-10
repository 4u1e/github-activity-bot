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
        .setName("info")
        .setDescription("Informationen über ein Repository")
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
                        .setContent("❌ **Repo nicht gefunden.**")
                );

            return interaction.reply({
                components: [container],
                flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
            });
        }

        const d = res.data;

        const created = new Date(d.created_at).toLocaleDateString("de-DE");
        const updated = new Date(d.updated_at).toLocaleDateString("de-DE");

        const container = new ContainerBuilder()
            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent(`## 📦 ${d.full_name}`)
            )
            .addSeparatorComponents(
                new SeparatorBuilder()
                    .setDivider(true)
                    .setSpacing(SeparatorSpacingSize.Small)
            )
            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent(d.description || "*Keine Beschreibung vorhanden.*")
            )
            .addSeparatorComponents(
                new SeparatorBuilder()
                    .setDivider(true)
                    .setSpacing(SeparatorSpacingSize.Small)
            )
            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent(
                        `🌟 **Stars:** ${d.stargazers_count}\n` +
                        `🍴 **Forks:** ${d.forks_count}\n` +
                        `🐛 **Issues:** ${d.open_issues_count}\n` +
                        `📅 **Erstellt:** ${created}\n` +
                        `🔄 **Aktualisiert:** ${updated}`
                    )
            );

        await interaction.reply({
            components: [container],
            flags: MessageFlags.IsComponentsV2
        });
    }
};