import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import type { BotCommand } from "../types";
import { buildCommand } from "./build";

const helloCommand: BotCommand = {
	data: new SlashCommandBuilder()
		.setName("hello")
		.setDescription("Meet the AK Computer Science Club bot"),
	async execute(interaction) {
		await interaction.reply(
			`Hello, ${interaction.user}! I am the AK Computer Science Club bot. Try \`/help\` to see what I can do.`,
		);
	},
};

const helpCommand: BotCommand = {
	data: new SlashCommandBuilder()
		.setName("help")
		.setDescription("See the bot's commands and how to use them"),
	async execute(interaction) {
		await interaction.reply({
			embeds: [
				new EmbedBuilder()
					.setColor(0x57f287)
					.setTitle("AKCS Bot commands")
					.setDescription(
						[
							"`/hello` — Meet the bot",
							"`/events` — Learn where to find club events",
							"`/hack` — Get hackathon preparation tips",
							"`/build [topic]` — Get a project idea and first steps",
							"`/ask question:` — Get help with a CS learning question",
						].join("\n"),
					),
			],
			ephemeral: true,
		});
	},
};

const eventsCommand: BotCommand = {
	data: new SlashCommandBuilder()
		.setName("events")
		.setDescription("Find out where club events are announced"),
	async execute(interaction) {
		await interaction.reply(
			"There are no events saved in the bot yet. Check the server's announcements channel or ask a club officer. Organizers can update this response in `src/commands/index.ts`.",
		);
	},
};

const hackCommand: BotCommand = {
	data: new SlashCommandBuilder()
		.setName("hack")
		.setDescription("Get ready for your first hackathon"),
	async execute(interaction) {
		await interaction.reply({
			embeds: [
				new EmbedBuilder()
					.setColor(0xfee75c)
					.setTitle("Your first hackathon")
					.setDescription(
						"A hackathon is a friendly event where a team builds a project in a short time. You do not need to be an expert.",
					)
					.addFields(
						{ name: "Bring", value: "A laptop, charger, water, and an open mind." },
						{ name: "Good first goal", value: "Make one small feature work, then improve it." },
						{ name: "Team tip", value: "Split the work and tell teammates when you are stuck." },
					),
			],
		});
	},
};

const askCommand: BotCommand = {
	data: new SlashCommandBuilder()
		.setName("ask")
		.setDescription("Get a simple starting point for a CS question")
		.addStringOption((option) =>
			option
				.setName("question")
				.setDescription("What are you trying to understand or fix?")
				.setRequired(true)
				.setMaxLength(500),
		),
	async execute(interaction) {
		const question = interaction.options.getString("question", true);
		const lowerQuestion = question.toLowerCase();
		let suggestion =
			"Break the problem into one small step. Write down what you expected, what happened, and any error message. Then ask a club member with those details.";

		if (lowerQuestion.includes("error") || lowerQuestion.includes("bug")) {
			suggestion =
				"Read the first error message carefully and find the file and line it names. Add a log just before that line to inspect the values. Change one thing at a time.";
		} else if (lowerQuestion.includes("javascript") || lowerQuestion.includes("typescript")) {
			suggestion =
				"Start by identifying the input, the result you want, and the small steps between them. Test those steps in a tiny example before adding them to the full project.";
		} else if (lowerQuestion.includes("discord") || lowerQuestion.includes("command")) {
			suggestion =
				"A slash command has two parts: its name and options are registered with Discord, then an `execute` function decides how the bot replies. Look at `src/commands/build.ts` for an example.";
		}

		await interaction.reply({
			content: `**Your question:** ${question}\n\n**A good next step:** ${suggestion}\n\nThis is a built-in study helper, not an AI answer. Never paste passwords or bot tokens into a question.`,
			ephemeral: true,
		});
	},
};

export const commands: BotCommand[] = [
	helloCommand,
	helpCommand,
	eventsCommand,
	hackCommand,
	buildCommand,
	askCommand,
];
