"use strict";

let input = 5;
let timer;

function countDown() {
    input = input - 1;
    console.log(input);

    if (input <= 0) {
        clearInterval(timer);
        console.log("Time's up!");
    }
}

function startTimer() {
    timer = setInterval(countDown, 1000);
}

startTimer();