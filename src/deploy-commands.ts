import "dotenv/config";
import { REST, Routes } from "discord.js";
import { commands } from "./commands";

const { TOKEN: token, CLIENT_ID: clientId, GUILD_ID: guildId } = process.env;

if (!token || !clientId || !guildId) {
	throw new Error(
		"TOKEN, CLIENT_ID, and GUILD_ID are required. Copy .env.example to .env and fill them in.",
	);
}

// The check above guarantees these values exist. New constants keep that fact
// clear to TypeScript even inside the async function below.
const botToken = token;
const applicationId = clientId;
const testServerId = guildId;

const rest = new REST({ version: "10" }).setToken(botToken);

async function deploy() {
	console.log(`Registering ${commands.length} commands in test server ${testServerId}...`);
	await rest.put(Routes.applicationGuildCommands(applicationId, testServerId), {
		body: commands.map((command) => command.data.toJSON()),
	});
	console.log("Commands registered successfully.");
}

deploy().catch((error) => {
	console.error("Could not register commands:", error);
	process.exitCode = 1;
});
