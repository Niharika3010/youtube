let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let message = document.querySelector("#message");
let game = document.querySelector(".game");

let turnO = false;
let count = 0;

const line = document.createElement("div");
line.id = "line";
game.appendChild(line);

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const lineStyles = [
    "top:50px; left:0; width:320px; transform:rotate(0deg);",
    "top:160px; left:0; width:320px; transform:rotate(0deg);",
    "top:270px; left:0; width:320px; transform:rotate(0deg);",

    "top:0; left:50px; width:320px; transform:rotate(90deg);",
    "top:0; left:160px; width:320px; transform:rotate(90deg);",
    "top:0; left:270px; width:320px; transform:rotate(90deg);",

    "top:0; left:0; width:450px; transform:rotate(45deg);",
    "top:320px; left:0; width:450px; transform:rotate(-45deg);"
];

boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "O";
            box.style.color = "#ff2e63";
            turnO = false;
            message.innerText = "Player X Turn";
        } else {
            box.innerText = "X";
            box.style.color = "#008cff";
            turnO = true;
            message.innerText = "Player O Turn";
        }

        box.disabled = true;

        count++;

        checkWinner();
    });
});

const checkWinner = () => {

    let winnerFound = false;

    winPatterns.forEach((pattern, index) => {

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {

            if (pos1 === pos2 && pos2 === pos3) {

                winnerFound = true;

                message.innerText = `🎉 Winner is ${pos1}`;

                disableBoxes();

                line.style.display = "block";
                line.style.cssText += lineStyles[index];
            }
        }
    });

    if (count === 9 && !winnerFound) {
        message.innerText = "😅 Match Draw!";
    }
};

const disableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};

const enableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    });

    line.style.display = "none";
};

resetBtn.addEventListener("click", () => {

    turnO = false;
    count = 0;

    enableBoxes();

    message.innerText = "Player X Turn";
});