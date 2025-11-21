document.addEventListener("DOMContentLoaded", () => {

    const startBtn = document.getElementById("startBtn");
    const quizIntro = document.getElementById("quiz-intro");
    const quizContainer = document.getElementById("quiz-container");

    let currentIndex = 0;
    let score = { WEB: 0, PYTHON: 0, AI: 0, KREATIF: 0 };

    const questions = [
        { question: "1. Kamu paling suka tugas yang seperti apa?", answers: { A: { text: "Bikin tampilan yang bagus", type: "WEB" }, B: { text: "Ngatur logika atau hitung-hitungan", type: "PYTHON" }, C: { text: "Eksperimen sama teknologi baru", type: "AI" }, D: { text: "Nulis, ngedit, atau bikin konten", type: "KREATIF" } } },
        { question: "2. Saat belajar, kamu lebih...", answers: { A: { text: "Suka lihat contoh visual", type: "WEB" }, B: { text: "Suka step-by-step dan struktur", type: "PYTHON" }, C: { text: "Suka nyoba tools baru", type: "AI" }, D: { text: "Suka brainstorming ide", type: "KREATIF" } } },
        { question: "3. Kamu paling nyaman kerja seperti apa?", answers: { A: { text: "Desain UI/UX", type: "WEB" }, B: { text: "Coding logic", type: "PYTHON" }, C: { text: "Analisa data + AI tools", type: "AI" }, D: { text: "Bikin presentasi/konten", type: "KREATIF" } } },
        { question: "4. Kalau dikasih waktu 1 jam, kamu pilih?", answers: { A: { text: "Desain web simple", type: "WEB" }, B: { text: "Ngoding CLI kecil", type: "PYTHON" }, C: { text: "Nyoba AI generator", type: "AI" }, D: { text: "Bikin poster menarik", type: "KREATIF" } } }
    ];

    function loadQuestion() {
        const q = questions[currentIndex];
        quizContainer.innerHTML = `
            <h3 class="quiz-question">${q.question}</h3>
            <div class="quiz-answers">
                <button class="btn quiz-btn" data-letter="A">${q.answers.A.text}</button>
                <button class="btn quiz-btn" data-letter="B">${q.answers.B.text}</button>
                <button class="btn quiz-btn" data-letter="C">${q.answers.C.text}</button>
                <button class="btn quiz-btn" data-letter="D">${q.answers.D.text}</button>
            </div>
        `;
        document.querySelectorAll(".quiz-btn").forEach(btn => {
            btn.addEventListener("click", () => answer(btn.dataset.letter));
        });
    }

    function startQuiz() {
        quizIntro.style.display = "none";
        quizContainer.style.display = "block";
        quizContainer.style.pointerEvents = "auto";
        loadQuestion();
    }

    function answer(letter) {
        const type = questions[currentIndex].answers[letter].type;
        score[type]++;
        currentIndex++;
        if (currentIndex < questions.length) loadQuestion();
        else showResult();
    }

    function showResult() {
        let best = Object.keys(score).reduce((a,b) => score[a]>score[b]?a:b);
        const resultText = { WEB: "Kamu cocok jadi Web Designer atau UI/UX!", PYTHON: "Kamu cocok masuk jalur Python / Data!", AI: "Kamu cocok eksplor AI & teknologi terbaru!", KREATIF: "Kamu cocok ke bidang kreatif digital!" }[best];
        quizContainer.innerHTML = `
            <h2 class="quiz-result-title">Hasil Kamu:</h2>
            <p class="quiz-result-text">${resultText}</p>
            <button class="btn" id="restartBtn">Ulangi Kuis</button>
        `;
        document.getElementById("restartBtn").addEventListener("click", restartQuiz);
    }

    function restartQuiz() {
        currentIndex = 0;
        score = { WEB: 0, PYTHON: 0, AI: 0, KREATIF: 0 };
        quizIntro.style.display = "block";
        quizContainer.style.display = "none";
    }

    startBtn.addEventListener("click", startQuiz);

});
