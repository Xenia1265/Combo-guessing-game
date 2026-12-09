const output = document.querySelector(".output");
const message = document.createElement("div");
const gameArea = document.createElement("div");
const btn = document.createElement("button");
const winMessage = document.createElement("div");
const game = {attempts: 0, num: 4};
output.append(message);
output.append(gameArea);
output.append(btn);
btn.classList.add("btn");
gameArea.id = "gameArea";
message.classList.add("message");

btn.textContent = "Start Game";
outputMessage("Click the button to start game");

function outputMessage(html) {
    message.innerHTML = html;
}

btn.addEventListener ("click", (e) => {
    if (btn.textContent === "Start Game") {
        winMessage.remove();
        game.attempts = 0;
        makeBoard();
        btn.textContent = "Check Answer";
        outputMessage("Guess the combo: adjust the dials");
    } else if (btn.textContent === "Check Answer") {
        checkAnswer();
    }
});

function makeBoard() {
    gameArea.innerHTML = "";
    for (let x=0; x<game.num; x++) {
        const ele = document.createElement("input");
        ele.setAttribute ("type", "number");
        ele.max = 9;
        ele.min = 0;
        ele.correct = Math.floor(Math.random()*10);
        ele.classList.add("dial");
        ele.value = 5;
        gameArea.append(ele);
    }
}

function checkAnswer() {
    const combos = document.querySelectorAll(".dial");
    let wins = 0;
    combos.forEach ((el) => {
        console.log (el.correct);
        if (el.correct == el.value) {
            wins++;
            el.style.background = "linear-gradient(145deg, rgb(34, 139, 34) 0%, rgb(50, 255, 50) 100%)";
        } else if (el.correct > el.value) {
            el.style.background = "linear-gradient(145deg, rgb(255, 127, 80) 0%, rgb(255, 200, 128) 100%)";
        } else if (el.correct < el.value) {
            el.style.background = "linear-gradient(145deg, rgb(100, 129, 237) 0%, rgb(148, 202, 255) 100%)";
        }
    });
    outputMessage(`You got ${wins} of ${combos.length}`);
    game.attempts++;
    if (wins === combos.length) {
        winMessage.textContent = `Congratulations! It took ${game.attempts} attempts.`
        winMessage.classList.add("message");
        output.append(winMessage);
        btn.textContent = "Start Game"
    }
}