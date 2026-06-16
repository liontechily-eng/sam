let timeLeft = 10;
const timerElement = document.getElementById("timer");

const countdown = setInterval(function () {
  timeLeft--;
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;

  /* console.log(minutes + ":" + (seconds < 10 ? "0" : "") + seconds); */

  if (minutes < 10) {
    minutes = "0" + minutes;
  }

  if (seconds < 10) {
    seconds = "0" + seconds;
  }
  timerElement.textContent = `${minutes}:${seconds}`;

  if (timeLeft <= 0) {
    timerElement.textContent = "TIME UP BRO😡";
    timerElement.style.color = "red";
  }
}, 1000);
