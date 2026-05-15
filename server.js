const { Client, GatewayIntentBits } = require('discord.js');
const mineflayer = require('mineflayer');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const bot = mineflayer.createBot({
    host: "tubasa82_kikaku.aternos.me",
    port: 39457,
    username: "DoneruBot"
});

client.on('messageCreate', message => {

    if(message.channel.name !== "doneru") return;

    const text = message.content;

    console.log(text);

    // 4000円
    if(text.includes("4000")){

        bot.chat('/summon wither ~ ~ ~');

        bot.chat('/title @a title {"text":"ウィザー召喚！","color":"red"}');
    }

    // 2000円
    if(text.includes("2000")){
        bot.chat('/summon warden ~ ~ ~');
    }

    // 500円
    if(text.includes("500")){
        bot.chat('/summon creeper ~ ~ ~');
    }

});

client.login("MTUwNDc5NTA5MTY2NTk0ODcyMg.GTMgAd.Kvo096XwE83dN0GnDegyaq-iR85JSUvrZItTtE");
