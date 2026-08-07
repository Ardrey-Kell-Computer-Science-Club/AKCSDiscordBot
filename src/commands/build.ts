import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import type { BotCommand } from "../types";

const ideas: Record<string, { project: string; firstSteps: string[] }> = {
	beginner: {
		project: "Build a personal quiz game",
		firstSteps: [
			"Choose five questions and their answers.",
			"Show one question at a time.",
			"Keep score and show the result at the end.",
		],
	},
	web: {
		project: "Build a club event webpage",
		firstSteps: [
			"Create a heading and a short club description with HTML.",
			"Add event cards and style them with CSS.",
			"Use JavaScript to filter past and upcoming events.",
		],
	},
	discord: {
		project: "Add a study-tip command to this bot",
		firstSteps: [
			"Create a slash command named `study-tip`.",
			"Store a few tips in an array.",
			"Reply with one randomly selected tip.",
		],
	},
};

export const buildCommand: BotCommand = {
	data: new SlashCommandBuilder()
		.setName("build")
		.setDescription("Get a small CS project idea and a starting plan")
		.addStringOption((option) =>
			option
				.setName("topic")
				.setDescription("What would you like to build?")
				.addChoices(
					{ name: "Beginner project", value: "beginner" },
					{ name: "Website", value: "web" },
					{ name: "Discord bot", value: "discord" },
				),
		),
	async execute(interaction) {
		const topic = interaction.options.getString("topic") ?? "beginner";
		const idea = ideas[topic] ?? ideas.beginner!;

		await interaction.reply({
			embeds: [
				new EmbedBuilder()
					.setColor(0x5865f2)
					.setTitle(idea.project)
					.setDescription(
						idea.firstSteps.map((step, index) => `${index + 1}. ${step}`).join("\n"),
					)
					.setFooter({ text: "Start small. Make one step work before adding more." }),
			],
		});
	},
};
