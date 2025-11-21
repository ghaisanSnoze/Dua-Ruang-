(function() {
  const timerDisplay = document.getElementById("timerDisplay");
  const encouragementEl = document.getElementById("encouragement");
  const startBtn = document.getElementById("startBtn");
  const stopBtn = document.getElementById("stopBtn");
  const resetBtn = document.getElementById("resetBtn");
  const waitingVideo = document.getElementById("waitingVideo");
  const finishedVideo = document.getElementById("finishedVideo");
  const bellSound = document.getElementById("bellSound");
  const sessionInfo = document.getElementById("sessionInfo");

  const startEncouragements = [
    "Yuk, fokus dulu! 💪",
    "Semangat, ini waktunya belajar!",
    "Ayo, konsentrasi 25 menit!"
  ];

  const finishEncouragements = [
    "Yeay, selesai fase ini! 🎉",
    "Mantap, waktunya istirahat!",
    "Kerja keras lo keren banget!"
  ];

  let totalMinutes = 25;
  let timeLeft = totalMinutes * 60; // detik
  let timerInterval = null;
  let sessionCount = 1;
  let phase = 1;
  const totalPhases = 4;

  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2,"0");
    const s = (sec % 60).toString().padStart(2,"0");
    return `${m}:${s}`;
  }

  function randomMessage(arr){
    return arr[Math.floor(Math.random()*arr.length)];
  }

  function updateDisplay() {
    timerDisplay.textContent = formatTime(timeLeft);
  }

  function startTimer() {
    if(timerInterval) return;

    encouragementEl.textContent = randomMessage(startEncouragements);
    waitingVideo.style.display = "block";
    finishedVideo.style.display = "none";

    timerInterval = setInterval(() => {
      timeLeft--;
      updateDisplay();

      if(timeLeft <= 0){
        finishPhase();
      }
    }, 1000);
  }

  function stopTimer() {
    if(timerInterval){
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function resetTimer() {
    stopTimer();
    timeLeft = totalMinutes * 60;
    updateDisplay();
    encouragementEl.textContent = "";
    waitingVideo.style.display = "block";
    finishedVideo.style.display = "none";
  }

  function finishPhase() {
    stopTimer();
    encouragementEl.textContent = randomMessage(finishEncouragements);
    waitingVideo.style.display = "none";
    finishedVideo.style.display = "block";
    finishedVideo.play();
    bellSound.play();

    phase++;
    if(phase > totalPhases){
      phase = 1;
      sessionCount++;
    }

    sessionInfo.textContent = `Sesi ke: ${sessionCount}, Phase: ${phase}`;
    timeLeft = totalMinutes * 60;
    updateDisplay();
  }

  startBtn.addEventListener("click", startTimer);
  stopBtn.addEventListener("click", stopTimer);
  resetBtn.addEventListener("click", resetTimer);

  updateDisplay();
})();
