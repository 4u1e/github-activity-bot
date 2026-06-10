import { ContainerBuilder, TextDisplayBuilder, MessageFlags } from "discord.js";

export default {
    name: "interactionCreate",
    once: false,

    async execute(interaction, client) {

        if (!interaction.isChatInputCommand())
            return;

        const command = client.commands.get(interaction.commandName);

        if (!command)
            return;

        try {

            await command.execute(interaction, client);

        } catch (error) {

            console.error(error);

            const container = new ContainerBuilder()
                .addTextDisplayComponents(
                    new TextDisplayBuilder()
                        .setContent("❌ **Fehler beim Ausführen des Befehls.**")
                );

            const response = {
                components: [container],
                flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
            };

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(response);
            } else {
                await interaction.reply(response);
            }
        }
    }
};