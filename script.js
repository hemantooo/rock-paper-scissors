// script.js

let userScore = 0;
let cpuScore = 0;
let drawScore = 0;

function playGame(userChoice){

    let choices = ["Rock","Paper","Scissors"];
    let cpuChoice = choices[Math.floor(Math.random()*3)];

    document.getElementById("userChoice").innerText = userChoice;
    document.getElementById("cpuChoice").innerText = cpuChoice;

    let result = "";

    if(userChoice === cpuChoice){
        drawScore++;
        result = "😐 It's a Draw!";
    }

    else if(
        (userChoice === "Rock" && cpuChoice === "Scissors") ||
        (userChoice === "Paper" && cpuChoice === "Rock") ||
        (userChoice === "Scissors" && cpuChoice === "Paper")
    ){
        userScore++;
        result = "🔥 You Win!";
    }

    else{
        cpuScore++;
        result = "💀 CPU Wins!";
    }

    document.getElementById("userScore").innerText = userScore;
    document.getElementById("cpuScore").innerText = cpuScore;
    document.getElementById("drawScore").innerText = drawScore;
    document.getElementById("result").innerText = result;
}

function resetGame(){
    userScore = 0;
    cpuScore = 0;
    drawScore = 0;

    document.getElementById("userScore").innerText = 0;
    document.getElementById("cpuScore").innerText = 0;
    document.getElementById("drawScore").innerText = 0;

    document.getElementById("userChoice").innerText = "-";
    document.getElementById("cpuChoice").innerText = "-";
    document.getElementById("result").innerText = "Make Your Move!";
}