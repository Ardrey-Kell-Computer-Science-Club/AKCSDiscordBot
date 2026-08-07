import "dotenv/config";
import { createServer } from "node:http";
import { Client, Events, GatewayIntentBits } from "discord.js";
import { commands } from "./commands";

const token = process.env.TOKEN;

if (!token) {
	throw new Error("TOKEN is missing. Copy .env.example to .env and add your bot token.");
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const commandMap = new Map(commands.map((command) => [command.data.name, command]));

client.once(Events.ClientReady, (readyClient) => {
	console.log(`Ready! Logged in as ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
	if (!interaction.isChatInputCommand()) return;

	const command = commandMap.get(interaction.commandName);
	if (!command) return;

	try {
		await command.execute(interaction);
	} catch (error) {
		console.error(`Command /${interaction.commandName} failed:`, error);
		const message = "Something went wrong while running that command. Please try again.";

		if (interaction.replied || interaction.deferred) {
			await interaction.followUp({ content: message, ephemeral: true });
		} else {
			await interaction.reply({ content: message, ephemeral: true });
		}
	}
});

const port = Number(process.env.PORT ?? 3000);
const healthServer = createServer((request, response) => {
	if (request.url === "/healthz") {
		response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
		response.end("ok\n");
		return;
	}

	response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
	response.end("Not found\n");
});

healthServer.listen(port, "0.0.0.0", () => {
	console.log(`Health server listening on port ${port}`);
});

healthServer.on("error", (error) => {
	console.error("Health server failed to start:", error);
	client.destroy();
	process.exitCode = 1;
});

const shutdown = () => {
	console.log("Shutting down...");
	client.destroy();
	if (healthServer.listening) {
		healthServer.close(() => process.exit(0));
	} else {
		process.exit(0);
	}
};

process.once("SIGTERM", shutdown);
process.once("SIGINT", shutdown);

client.login(token).catch((error) => {
	console.error("Could not log in to Discord:", error);
	healthServer.close(() => process.exit(1));
});
