import "dotenv/config";
import { Telegraf } from "telegraf";
import { registerHandlers } from "./handlers/handler.js";

const botToken = process.env.BOT_TOKEN;

export function initBots() {
    try {

        if (!botToken) {
            console.warn(`[BOT] Bot token are empty. Please insert in .env file.`);
        }

        const bot = new Telegraf(botToken, { handlerTimeout: 180_000 });
        registerHandlers(bot);
        console.log('[BOT] Bot instance created');
        return bot;
    } catch (err) {
        console.error('[BOT] Bot instance failed to initialize: ', err?.message || err);
    }
}

export async function startBot(bot) {
    if (!bot) {
        console.log("[BOT] No bot to start");
        return;
    }
    try {
        bot.startPolling({ timeout: 15 });
        console.log(`[BOT] Bot connected`)
    } catch (err) {
        console.error(`[BOT] ${botToken} bot failed: `, err?.message || err)
    }
}

export function stopBot(bot, signal) {
    try {
        bot.stop(signal);
        console.log("[SHUTDOWN] Bot stoped");
    } catch (err) {
        console.error("[SHUTDOWN] Error while stopping the bot: ", err?.message || err)
    }
}