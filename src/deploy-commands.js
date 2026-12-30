require("dotenv").config();
const { REST, Routes, SlashCommandBuilder } = require("discord.js");

const required = ["DISCORD_TOKEN", "CLIENT_ID", "GUILD_ID"];
for (const key of required) {
  if (!process.env[key]) throw new Error(`Missing ${key} in .env`);
}

const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Check whether Novaris MarketBot is online."),
  new SlashCommandBuilder()
    .setName("market")
    .setDescription("Open the Novaris marketplace introduction.")
].map(command => command.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  await rest.put(
    Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
    { body: commands }
  );
  console.log("Registered Novaris MarketBot test-server commands.");
})().catch(error => {
  console.error(error);
  process.exit(1);
});
