require("dotenv").config();
const { Client, GatewayIntentBits, Events } = require("discord.js");

if (!process.env.DISCORD_TOKEN) {
  console.error("Missing DISCORD_TOKEN. Add it to your local .env or Railway Variables.");
  process.exit(1);
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, readyClient => {
  console.log(`Novaris MarketBot online as ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    await interaction.reply({ content: "Novaris MarketBot is online.", ephemeral: true });
  }

  if (interaction.commandName === "market") {
    await interaction.reply({
      content: "Welcome to Novaris Market. Browse aircraft, airports and aviation services here. Roblox Hub purchasing will be connected in a later step.",
      ephemeral: true
    });
  }
});

client.login(process.env.DISCORD_TOKEN);
