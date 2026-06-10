import {
    SlashCommandBuilder,
    ContainerBuilder,
    TextDisplayBuilder,
    MessageFlags
} from "discord.js";
import { getGuilds, saveGuilds } from "../utils/storage.js";

export default {
    data: new SlashCommandBuilder()
        .setName("remove")
        .setDescription("Entfernt GitHub Tracking vom Server"),

    async execute(interaction) {

        const guilds = getGuilds();

        if (!guilds[interaction.guild.id]) {
            const container = new ContainerBuilder()
                .addTextDisplayComponents(
                    new TextDisplayBuilder()
                        .setContent("❌ **Kein Setup gefunden.**")
                );

            return interaction.reply({
                components: [container],
                flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
            });
        }

        delete guilds[interaction.guild.id];
        saveGuilds(guilds);

        const container = new ContainerBuilder()
            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent("🗑️ **GitHub Tracking wurde erfolgreich entfernt.**")
            );

        await interaction.reply({
            components: [container],
            flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
        });
    }
};