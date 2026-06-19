import "dotenv/config";
import { Client, Events, GatewayIntentBits } from "discord.js";

import build = require("./commands/build");

const client = new Client({
	intents: [GatewayIntentBits.Guilds],
});

const commands = new Map();

commands.set(build.data.name,build);

client.once(Events.ClientReady, (readyClient) => {
	console.log(`Logged in as ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
	if (!interaction.isChatInputCommand()) return;

	if (interaction.commandName === "hello") {
		await interaction.reply("Hello! I am the Ardrey Kell CS Club Bot.");
	}

	if (interaction.commandName === "events") {
		await interaction.reply(
			"No upcoming events yet. Officers can update this later.",
		);
	}

	if (interaction.commandName === "ask") {
		const question = interaction.options.getString("question", true);

		await interaction.reply(
			`You asked: "${question}"\n\nAI integration coming soon.`,
		);
	}
});

client.login(process.env.TOKEN);
