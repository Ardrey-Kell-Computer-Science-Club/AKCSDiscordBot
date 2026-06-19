// in here is the build command logic
// this should have

const { SlashCommandBuilder } = require("discord.js");

export const build = {
	data: new SlashCommandBuilder()
		.setName("build")
		.setDescription("This is the build command for making"),
	async execute(interaction: any) {
		await interaction.reply("Building");
	},
};
