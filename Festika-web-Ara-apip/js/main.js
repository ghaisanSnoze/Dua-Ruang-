/* main.js — general interactive logic for Well-Being, Tools, Career Quiz
   Safe: will only hook events if the related elements exist on the page.
*/

(function () {
  /* ----------------- Mood check logic ----------------- */
  function submitMoodHandler() {
    const slider = document.getElementById("moodSlider");
    const resultEl = document.getElementById("mood-result");
    if (!slider || !resultEl) return;

    const mood = parseInt(slider.value, 10);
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

    const chosen = mood <= 5
      ? messageLow[Math.floor(Math.random() * messageLow.length)]
      : messageHigh[Math.floor(Math.random() * messageHigh.length)];

    // show result
    resultEl.innerHTML = `
      <div class="result">
        <strong>Mood:</strong> ${mood} <br>
        <em>${chosen}</em>
      </div>
    `;

    // save to localStorage history
    try {
      const key = "festika_mood_history";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.push({ mood: mood, note: chosen, time: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(prev));
    } catch (e) {
      // ignore storage errors
    }
  }

  // attach mood submit if elements exist
  const moodSubmitBtn = document.querySelector("[data-mood-submit]"); // optional button attribute usage
  if (moodSubmitBtn) {
    moodSubmitBtn.addEventListener("click", submitMoodHandler);
  }
  // also support if page uses "Simpan" button inline with onClick
  if (document.getElementById("mood") && document.getElementById("mood-result")) {
    // some pages might want auto-update on change
    document.getElementById("mood").addEventListener("change", submitMoodHandler);
  }

  /* ----------------- Pomodoro Timer (simple) ----------------- */
  let pomodoroInterval = null;
  function startPomodoro(durationSeconds = 1500, displayElId = "timer") {
    const display = document.getElementById(displayElId);
    if (!display) return;

    let time = durationSeconds;
    clearInterval(pomodoroInterval); // clear any existing

    function update() {
      const minutes = Math.floor(time / 60);
      const seconds = time % 60;
      display.textContent = `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
      time--;
      if (time < 0) {
        clearInterval(pomodoroInterval);
        display.textContent = "00:00";
        alert("Sesi selesai! Istirahat ya :)");
      }
    }

    update();
    pomodoroInterval = setInterval(update, 1000);
  }

  // hook start button if exists
  const startPomBtn = document.querySelector("[data-start-pom]");
  if (startPomBtn) {
    startPomBtn.addEventListener("click", () => startPomodoro(1500, "timer"));
  }

  /* ----------------- Career Quiz (client-side) ----------------- */
  const quizContainer = document.getElementById("quiz-container");
  const quizIntro = document.getElementById("quiz-intro");

  // Basic question set
  const questions = [
    {
      question: "1. Kamu paling suka tugas yang seperti apa?",
      answers: {
        A: { text: "Bikin tampilan yang cakep", type: "WEB" },
        B: { text: "Ngulik logika & problem solving", type: "PYTHON" },
        C: { text: "Eksperimen teknologi baru", type: "AI" },
        D: { text: "Bikin konten dan visual", type: "KREATIF" }
      }
    },
    {
      question: "2. Saat belajar, kamu lebih...",
      answers: {
        A: { text: "Suka lihat contoh visual", type: "WEB" },
        B: { text: "Suka step-by-step dan struktur", type: "PYTHON" },
        C: { text: "Suka coba tools baru", type: "AI" },
        D: { text: "Suka brainstorming ide", type: "KREATIF" }
      }
    },
    {
      question: "3. Kamu paling nyaman kerja seperti apa?",
      answers: {
        A: { text: "Desain UI/UX", type: "WEB" },
        B: { text: "Coding logika", type: "PYTHON" },
        C: { text: "Analisa data & AI", type: "AI" },
        D: { text: "Bikin presentasi/konten", type: "KREATIF" }
      }
    },
    {
      question: "4. Kalau dikasih waktu 1 jam, kamu pilih?",
      answers: {
        A: { text: "Desain web simple", type: "WEB" },
        B: { text: "Ngoding CLI kecil", type: "PYTHON" },
        C: { text: "Nge-test model AI", type: "AI" },
        D: { text: "Bikin poster menarik", type: "KREATIF" }
      }
    }
  ];

  let quizIndex = 0;
  let quizScore = { WEB: 0, PYTHON: 0, AI: 0, KREATIF: 0 };

  function loadQuestion() {
    if (!quizContainer) return;
    const q = questions[quizIndex];
    quizContainer.innerHTML = `
      <div class="section-card">
        <h3>${q.question}</h3>
        <div class="form-row">
          <button class="quiz-btn" data-answer="A">${q.answers.A.text}</button>
          <button class="quiz-btn" data-answer="B">${q.answers.B.text}</button>
          <button class="quiz-btn" data-answer="C">${q.answers.C.text}</button>
          <button class="quiz-btn" data-answer="D">${q.answers.D.text}</button>
        </div>
      </div>
    `;

    // attach handlers
    const btns = quizContainer.querySelectorAll("[data-answer]");
    btns.forEach(b => b.addEventListener("click", (e) => {
      const letter = e.currentTarget.getAttribute("data-answer");
      handleAnswer(letter);
    }));
  }

  function handleAnswer(letter) {
    const q = questions[quizIndex];
    const type = q.answers[letter].type;
    quizScore[type] = (quizScore[type] || 0) + 1;
    quizIndex++;
    if (quizIndex < questions.length) loadQuestion();
    else showQuizResult();
  }

  function showQuizResult() {
    if (!quizContainer) return;
    // determine best
    const best = Object.keys(quizScore).reduce((a, b) => (quizScore[a] > quizScore[b] ? a : b));
    let text = "";
    if (best === "WEB") text = "Kamu cocok ke Web Design / UI/UX.";
    if (best === "PYTHON") text = "Kamu cocok ke Python / Data.";
    if (best === "AI") text = "Kamu cocok ke AI & Research Tools.";
    if (best === "KREATIF") text = "Kamu cocok ke bidang Kreatif Digital.";

    quizContainer.innerHTML = `
      <div class="section-card">
        <h3>Hasil Kuis</h3>
        <p>${text}</p>
        <p><small>Skor: ${JSON.stringify(quizScore)}</small></p>
        <button class="btn" id="quizRestart">Ulangi Kuis</button>
      </div>
    `;
    const restart = document.getElementById("quizRestart");
    if (restart) restart.addEventListener("click", restartQuiz);
  }

  function restartQuiz() {
    quizIndex = 0;
    quizScore = { WEB: 0, PYTHON: 0, AI: 0, KREATIF: 0 };
    loadQuestion();
  }

  // Start quiz helper (if using an intro block with a "Mulai" button)
  function startQuiz() {
    if (quizIntro) quizIntro.style.display = "none";
    if (quizContainer) quizContainer.style.display = "block";
    quizIndex = 0;
    quizScore = { WEB: 0, PYTHON: 0, AI: 0, KREATIF: 0 };
    loadQuestion();
  }

  // If page has a "start quiz" button with id startQuizBtn
  const startQuizBtn = document.getElementById("startQuizBtn");
  if (startQuizBtn) startQuizBtn.addEventListener("click", startQuiz);

  // If the page already wants the quiz to load on page open:
  if (quizContainer && !quizContainer.innerHTML.trim()) {
    // keep it empty so intro can show; do not auto-load
    // (call startQuiz manually from HTML if you want it to start)
  }

  /* ----------------- Expose some helpers to window if needed (safe) ----------------- */
  window.Festika = {
    startPomodoro,
    startQuiz,
    submitMoodHandler: submitMoodHandler
  };
})();
