import { initBots, startBot, stopBot } from "./bot/bots.js";
import express from "express";
import router from "./api/router.js";

const app = express();
const PORT = process.env.PORT || 3000
let bot;

app.use('/api', router);

const server = app.listen(PORT, async () => {
    console.log(`[SERVER] Server listen on port ${PORT}`)
    bot = await initBots();
    await startBot(bot);
})

function shutdown(signal) {
    console.log(`[SHUTDOWN] Recieve ${signal}`);
    stopBot(bot, signal);
    server.close(() => {
        console.log("[SHUTDOWN] Server and bots stopped");
        process.exit(0);
    })
}

process.once("SIGINT", () => shutdown("SIGINT"))
process.once("SIGTERM", () => shutdown("SIGTERM"))