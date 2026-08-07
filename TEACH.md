# Learn by Building This Discord Bot

This guide is for students who may be new to Discord bots or TypeScript. You do not need to understand every line before you begin. A good way to learn is to make one small change, run the bot, and see what happens.

## The big picture

Think of the bot like a small front desk:

1. A student enters a slash command in Discord.
2. Discord sends that command to the running bot.
3. The bot finds the matching command in its command list.
4. That command creates a reply.
5. Discord shows the reply to the student.

There are two actions that beginners often mix up:

- **Registering commands** tells Discord which slash commands exist. Run `npm run deploy:commands` after changing a command's name, description, or choices.
- **Running the bot** lets the code receive a command and reply. Run `npm run dev` while testing.

You need both. A registered command can appear in Discord even while the bot is offline, but it cannot answer until the bot is running.

## A quick tour of the code

### `src/index.ts`

This is the starting point. It connects to Discord, listens for a command, finds the matching command, and runs it. It also catches errors so one broken command does not crash the whole bot.

### `src/commands/index.ts`

This file contains the smaller commands. Each command has two main parts:

- `data` tells Discord the command's name, description, and options.
- `execute` says what should happen when someone uses it.

Here is the basic shape:

```ts
const exampleCommand: BotCommand = {
  data: new SlashCommandBuilder()
    .setName("example")
    .setDescription("Show an example"),
  async execute(interaction) {
    await interaction.reply("Here is the example!");
  },
};
```

`async` and `await` mean that sending a message takes a little time, so the program waits for Discord to finish receiving it.

### `src/commands/build.ts`

`/build` has choices and more reply content, so it has its own file. Separating larger commands keeps files easier to read.

### `src/deploy-commands.ts`

This sends every command's `data` to your test server. It imports the same command list used by the running bot. That prevents a common mistake where Discord shows a command that the bot does not know how to run.

### `.env`

This local file holds private or machine-specific values. The most important one is the bot token, which works like the bot's password. Never share it or add it to Git.

## Your first change: add `/study-tip`

Open `src/commands/index.ts`. Add this command above the exported `commands` list:

```ts
const studyTipCommand: BotCommand = {
  data: new SlashCommandBuilder()
    .setName("study-tip")
    .setDescription("Get a short study tip"),
  async execute(interaction) {
    const tips = [
      "Explain the idea out loud in your own words.",
      "Practice for 20 minutes, then take a short break.",
      "Make a tiny example before solving the full problem.",
    ];

    const randomIndex = Math.floor(Math.random() * tips.length);
    await interaction.reply(tips[randomIndex]);
  },
};
```

Then add `studyTipCommand` inside the list at the bottom:

```ts
export const commands: BotCommand[] = [
  // the existing commands...
  studyTipCommand,
];
```

Check and test your work:

```bash
npm run check
npm run deploy:commands
npm run dev
```

Try `/study-tip` several times. You just made a command with stored data, a random choice, and a Discord reply.

## How to solve problems without guessing

When something fails, use this short checklist:

1. Read the first error message. Later errors may only be side effects.
2. Look for a file name and line number in the message.
3. Write down what you expected and what actually happened.
4. Add a `console.log(...)` just before the problem line to see the values there.
5. Change one thing, save, and test again.

Common problems:

| What you see | What to check |
| --- | --- |
| `TOKEN is missing` | Make sure the file is named exactly `.env` and contains `TOKEN=...` |
| Command does not appear | Run `npm run deploy:commands` and confirm `GUILD_ID` is your test server |
| Bot says it is not responding | Make sure `npm run dev` is still running and inspect its error |
| Old reply still appears | Save the file and restart the bot if the watcher did not restart |
| TypeScript reports a mistake | Start with the first file and line shown by `npm run check` |

## Ideas for what to build next

Try these in order from simpler to more challenging:

1. Add more project topics to `/build`.
2. Let `/hack` accept a topic such as `team`, `idea`, or `presentation`.
3. Move event information into a small JSON file that officers can edit without touching command code.
4. Add tests for the parts that choose tips or create replies.
5. Save event data in a database so officers can update it through Discord.

Keep each change small. Run `npm run check`, test it in a private server, and commit it before starting the next feature. Small steps make mistakes easier to find and make teamwork much easier.

## Words you will see

- **Bot:** A program that responds to people or events automatically.
- **Command:** A request such as `/help`.
- **Option:** Extra information given to a command, such as the topic in `/build topic:web`.
- **Interaction:** The command information Discord sends to the bot.
- **Token:** A private password that allows the program to sign in as the bot.
- **TypeScript:** JavaScript with extra checks that catch many mistakes before the program runs.
- **Deploy/register:** Send the command names and options to Discord.
- **Repository:** The project folder and its saved Git history.

You do not have to memorize these words. Return to this list when you meet one in the code or an error message.

## Deploying a free demo

The project also has a `render.yaml` file for a free Render demo. It tells Render how to build the project and how to check that the small health server is alive. Free web services can go to sleep, so this is best for showing the bot in class, not for promising that the club bot is online every minute.

The health server is separate from the Discord commands. It answers a simple web request at `/healthz`; it does not expose the token or any private data. The Discord client still does the real bot work.
