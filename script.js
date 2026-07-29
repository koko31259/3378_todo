let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

const display = document.querySelector(".display");
const startBtn = document.querySelector(".start");
const stopBtn = document.querySelector(".stop");
const lapBtn = document.querySelector(".lap");
const resetBtn = document.querySelector(".reset");
const lapsList = document.querySelector(".laps");

function updateDisplay() {
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    display.textContent = `${h}:${m}:${s}`;
}

function startTimer() {
    if (timer !== null) {
        return;
    }

    timer = setInterval(function () {
        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        updateDisplay();
    }, 1000);
}

function stopTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {
    stopTimer();

    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();

    lapsList.innerHTML = "";
}

function addLap() {
    if (timer === null) {
        return;
    }

    const li = document.createElement("li");

    li.textContent = `Lap ${lapsList.children.length + 1} - ${display.textContent}`;

    lapsList.appendChild(li);
}

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", addLap);

updateDisplay();