(function () {

  const slider = document.getElementById("moodSlider");
  const emoji = document.getElementById("emojiDisplay");
  const submitBtn = document.getElementById("submitMood");
  const resultEl = document.getElementById("mood-result");

  if (!slider || !emoji || !submitBtn || !resultEl) return;

  const faces = {
    1: "😭",
    2: "😢",
    3: "☹️",
    4: "🙁",
    5: "😐",
    6: "🙂",
    7: "😊",
    8: "😄",
    9: "😁",
    10: "🤩"
  };

  const messageLow = [
    "Gak apa-apa ngerasa down. Istirahat bentar, kamu nggak sendirian ❤️",
    "Pelan-pelan aja — langkah kecil itu juga kemajuan.",
    "Tarik napas dulu. Kamu sudah berusaha, dan itu berarti banyak.",
    "Hari ini berat memang. Besok masih ada kesempatan baru.",
    "Kamu kuat, bro. Semangat kecil hari ini akan tumbuh lagi."
  ];

  const messageHigh = [
    "Mantap! Energi kamu on fire, jangan lupa istirahat juga 🔥",
    "Keren, pake momentum ini buat ngebut tugas penting!",
    "Good vibes only — jaga ritme belajarmu.",
    "Asik! Hari ini produktif. Keep the flow!",
    "Energi positifmu nular, teruslah berkarya."
  ];

  // Update emoji saat slider geser
  slider.addEventListener("input", () => {
    const val = parseInt(slider.value, 10);
    emoji.textContent = faces[val] || "😐";
  });

  // Function to save mood
  function saveMood(mood, note){
    const key = "festika_mood_history";
    const prev = JSON.parse(localStorage.getItem(key) || "[]");
    prev.push({ mood, note, time: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(prev));
  }

  // Function to show history
  function showMoodHistory(){
    const historyEl = document.getElementById("mood-history");
    const key = "festika_mood_history";
    const history = JSON.parse(localStorage.getItem(key) || "[]");

    if(history.length === 0){
      historyEl.innerHTML = "<p>Tidak ada history mood.</p>";
    } else {
      historyEl.innerHTML = history.map(entry => {
        const date = new Date(entry.time).toLocaleString();
        return `<div class="history-entry">
                  <span>${faces[entry.mood]}</span>
                  <span>${entry.note}</span>
                  <small>${date}</small>
                </div>`;
      }).join("");
    }

    // toggle show + animasi
    if(historyEl.style.display === "none"){
      historyEl.style.display = "block";
      setTimeout(()=> historyEl.classList.add("show"), 10);
    } else {
      historyEl.classList.remove("show");
      setTimeout(()=> historyEl.style.display="none", 300);
    }
  }

  // Submit mood handler
  submitBtn.addEventListener("click", () => {
    const moodVal = parseInt(slider.value, 10);
    const chosen = moodVal <=5 
      ? messageLow[Math.floor(Math.random() * messageLow.length)]
      : messageHigh[Math.floor(Math.random() * messageHigh.length)];

    resultEl.innerHTML = `<div class="result"><strong>Mood:</strong> ${moodVal} <br><em>${chosen}</em></div>`;

    // save ke localStorage
    saveMood(moodVal, chosen);
  });

  // Attach history button
  const historyBtn = document.getElementById("showHistory");
  if(historyBtn){
    historyBtn.addEventListener("click", showMoodHistory);
  }

})();
