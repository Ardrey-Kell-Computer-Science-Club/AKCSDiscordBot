/** biome-ignore-all lint/style/noNonNullAssertion: <explanation> */
import "dotenv/config";
import { REST, Routes, SlashCommandBuilder } from "discord.js";

const commands = [
	new SlashCommandBuilder()
		.setName("build")
		.setDescription("Building a CS Project. View the wiki"),

	new SlashCommandBuilder()
		.setName("hello")
		.setDescription("Replies with Hello, World!"),

	new SlashCommandBuilder()
		.setName("events")
		.setDescription("View upcoming events in the club"),

	new SlashCommandBuilder()
		.setName("hack")
		.setDescription("View upcoming hackathons in the club"),

	new SlashCommandBuilder()
		.setName("build")
		.setDescription(
			"Help me build and contribute to the open source Ardrey Kell Computer Science ",
		),

	new SlashCommandBuilder()
		.setName("ask")
		.setDescription("Ask the AI a CS question")
		.addStringOption((option) =>
			option
				.setName("question")
				.setDescription("Your question")
				.setRequired(true),
		),
].map((command) => command.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN!);

async function deploy() {
	try {
		console.log("Registering the slash commands");
		console.log("CLIENT_ID:", process.env.CLIENT_ID);
		console.log("GUILD_ID:", process.env.GUILD_ID);
		console.log("TOKEN starts with:", process.env.TOKEN?.slice(0, 10));

		await rest.put(
			Routes.applicationGuildCommands(
				process.env.CLIENT_ID!,
				process.env.GUILD_ID!,
			),
			{ body: commands },
		);
	} catch (error) {
		console.error("Error occurred while registering slash commands:", error);
	}
}

deploy();
