const express = require("express");
const bodyParser = require("body-parser");
const mineflayer = require("mineflayer");

const app = express();

app.use(bodyParser.json());

const bot = mineflayer.createBot({
    host: "tubasa82_kikaku.aternos.me",
    port: 39457,
    username: "DoneruBot"
});

bot.on("spawn", () => {
    console.log("Bot接続成功");
});

bot.on("error", (err) => {
    console.log(err);
});

app.post("/doneru", (req, res) => {

    const amount = req.body.amount;
    const name = req.body.name || "匿名";

    console.log(`${name} が ${amount}円`);

    // 100円
    if(amount >= 100){
        bot.chat('/summon zombie ~ ~ ~');
    }

    // 500円
    if(amount >= 500){
        bot.chat('/summon creeper ~ ~ ~');
    }

    // 2000円
    if(amount >= 2000){
        bot.chat('/summon warden ~ ~ ~');
    }

    // 4000円
    if(amount >= 4000){
        bot.chat('/summon wither ~ ~ ~');
        bot.chat(`/title @a title {"text":"${name} がウィザー召喚！","color":"red"}`);
    }

    res.sendStatus(200);
});

app.get("/", (req, res) => {
    res.send("Doneru Bot 起動中");
});

app.listen(3000, () => {
    console.log("Webhook待機中");
});