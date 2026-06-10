import {
    SlashCommandBuilder,
    ContainerBuilder,
    TextDisplayBuilder,
    SeparatorBuilder,
    SeparatorSpacingSize,
    MessageFlags
} from "discord.js";
import { getGuilds, saveGuilds } from "../utils/storage.js";

export default {
    data: new SlashCommandBuilder()
        .setName("setup")
        .setDescription("Setup GitHub Tracking für diesen Server")
        .addStringOption(option =>
            option
                .setName("repository")
                .setDescription("z.B. microsoft/vscode")
                .setRequired(true)
        )
        .addChannelOption(option =>
            option
                .setName("channel")
                .setDescription("Channel für GitHub Updates")
                .setRequired(true)
        ),

    async execute(interaction) {

        const repo = interaction.options.getString("repository");
        const channel = interaction.options.getChannel("channel");

        const guilds = getGuilds();

        guilds[interaction.guild.id] = {
            repository: repo,
            channelId: channel.id
        };

        saveGuilds(guilds);

        const container = new ContainerBuilder()
            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent("## ✅ Setup abgeschlossen!")
            )
            .addSeparatorComponents(
                new SeparatorBuilder()
                    .setDivider(true)
                    .setSpacing(SeparatorSpacingSize.Small)
            )
            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent(
                        `📦 **Repository:** \`${repo}\`\n` +
                        `📢 **Channel:** <#${channel.id}>`
                    )
            );

        await interaction.reply({
            components: [container],
            flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
        });
    }
};