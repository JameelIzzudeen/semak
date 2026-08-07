export function registerHandlers(bot) {
    bot.on("text", async (ctx) => {
        const chatId = ctx.chat.id;
        const userId = ctx.from.id;
        const userText = ctx.message.text;

        console.log("============ NEW MESSAGE ============");
        console.log(`Chat ID: ${chatId} || User ID: ${userId}`);
        console.log(`Message: ${userText}`);
    })
}