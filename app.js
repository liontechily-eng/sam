const display = document.getElementById("screen");
const button = document.getElementById("btn");
const input = document.getElementById("input");
let letters = /[a-z]/gi;

button.addEventListener("click", function () {
  if (letters.test(input.value) || input.value.trim() === "") {
    alert("invalid");
    return;
  } else {
    timer = parseInt(input.value);
    display.style.color = "";
    const countdown = setInterval(function () {
      timer--;
      let minutes = Math.floor(timer / 60);
      let seconds = timer % 60;
      if (minutes < 10) {
        minutes = "0" + minutes;
      }

      if (seconds < 10) {
        seconds = "0" + seconds;
      }
      display.textContent = `${minutes}:${seconds}`;

      if (timer <= 0) {
        clearInterval(countdown);
        display.textContent = "Time up";
        display.style.color = "red";
      }
    }, 1000);
    function formatTime(totalSeconds) {
      let minutes = Math.floor(totalSeconds / 60);
      let seconds = totalSeconds % 60;

      if (minutes < 10) minutes = "0" + minutes;
      if (seconds < 10) seconds = "0" + seconds;

      return `${minutes}:${seconds}`;
    }
  }
});
