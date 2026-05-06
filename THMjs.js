import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

try {
    const secret = Math.floor(Math.random() * (20)) + 1;
    let tries = 0;
    let guess = 0;

    console.log("I am thinking of a number between 1 and 20 my slippery eel, what is it?");


    while (guess !== secret){
    
        const text = await rl.question("Take a guess my friend: ");
        guess = parseInt(text, 10);

        tries = tries + 1;

        if (guess < 1 || guess > 20) {
            console.log("That number is out of range my bluefin tuna. Try again.");
        } else if (guess < secret) {
            console.log("Too low my clownfish. Try again.");
        } else if (guess > secret){
            console.log("Well my Telescopefish, that is too high. Try again");
        } else {
            console.log("Goodjob my Blue danio. You got it in ", tries,"amount of tries.");
        }
    




} }finally {
    rl.close();
}













