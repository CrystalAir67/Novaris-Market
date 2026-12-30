# Novaris MarketBot

Official Discord bot for the Novaris aviation marketplace.

## Current starter commands
- `/ping` — checks bot availability.
- `/market` — displays the marketplace introduction.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill in the Discord values.
4. Run `npm run deploy` to register the test-server slash commands.
5. Run `npm start`.

## Railway
Set `DISCORD_TOKEN`, `CLIENT_ID`, and `GUILD_ID` in Railway Variables. Never commit a real token or API key.

## Roblox hub integration
The hub integration will use a server-side API endpoint and a secret API key. The Roblox client must never contain the API key. Hub purchasing and verification will be added after the bot's core marketplace commands are in place.

## Scope
Customer marketplace and administrator tools only. No seller applications, seller dashboards, seller reviews, or seller commands.
