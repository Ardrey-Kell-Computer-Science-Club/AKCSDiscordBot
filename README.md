# AK Computer Science Club Discord Bot

A small, beginner-friendly Discord bot for helping club members find information, start projects, and learn how bots work.

## What it can do

| Command | What it does |
| --- | --- |
| `/hello` | Introduces the bot |
| `/help` | Shows every available command |
| `/events` | Points members to current event information |
| `/hack` | Gives first-hackathon advice |
| `/build [topic]` | Suggests a project and simple first steps |
| `/ask question:` | Gives a safe starting point for a CS question |

`/ask` uses built-in tips. It does not send questions to an AI service, and it clearly tells users this in its reply.

## Run the bot locally

You need [Node.js](https://nodejs.org/) version 20 or newer and a Discord account.

1. Clone this repository and open its folder in a terminal.
2. Install the project:

   ```bash
   npm install
   ```

3. Create your private settings file:

   ```bash
   cp .env.example .env
   ```

4. Create an app in the [Discord Developer Portal](https://discord.com/developers/applications). On its **Bot** page, create/reset the bot token and put it in `.env` as `TOKEN`.
5. Copy the **Application ID** from **General Information** into `.env` as `CLIENT_ID`.
6. In Discord, turn on Developer Mode under **User Settings → Advanced**. Right-click your test server, choose **Copy Server ID**, and put it in `.env` as `GUILD_ID`.
7. On the Developer Portal's **Installation** page, add the `applications.commands` and `bot` scopes, then use the install link to add the bot to your test server.
8. Register the slash commands:

   ```bash
   npm run deploy:commands
   ```

9. Start the bot:

   ```bash
   npm run dev
   ```

When the terminal says `Ready!`, try `/help` in the test server. Keep this terminal running while you use the bot.

## Useful commands for contributors

```bash
npm run dev              # Run and restart after saved code changes
npm start                # Run compiled app (after npm run build)
npm run deploy:commands  # Send command names/options to Discord
npm run build            # Create runnable JavaScript in dist/
npm run check            # Check the TypeScript code for mistakes
npm test                 # Run the current project checks
```

Run `npm run deploy:commands` whenever you add a command or change a command's name, description, or options. Changing only the reply does not require redeploying.

## Project layout

```text
src/
  index.ts             Starts Discord, receives commands, and handles errors
  deploy-commands.ts   Registers slash commands in the test server
  types.ts             Describes the shape every command must follow
  commands/
    index.ts           Most command definitions and replies
    build.ts           The larger /build command
.env.example           A safe example of required private settings
TEACH.md               A student-friendly lesson and extension guide
```

## Safety

- Never commit `.env` or share your bot token. The project ignores `.env` automatically.
- If a token is ever posted publicly, reset it immediately in the Discord Developer Portal.
- Test new commands in a private server before using them in the club server.
- The bot asks only for the `Guilds` intent because its current commands do not need to read ordinary messages.

## Learn and contribute

Start with [TEACH.md](TEACH.md). It explains the code in plain language and walks through adding a command.

## Optional free Render deployment

This repository includes a `render.yaml` blueprint. In Render, choose **New → Blueprint**, connect the GitHub repository, and enter the three secret environment values when prompted. Render will use `npm ci && npm run build`, start the compiled bot with `npm start`, and check `/healthz`.

The free Render web service is for demos and testing. It can sleep when it has no incoming web traffic, so open the service's `/healthz` URL and wait for it to wake before a Discord demo. The Discord gateway connection by itself does not wake a sleeping web service. For a bot that must stay online all day, use a computer that stays powered on or a continuously running VPS instead.
