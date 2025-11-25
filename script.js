/* -----------------------------------------------------------
   SCRIPT PROFISSIONAL — TEMA + QUIZ + INTERAÇÕES
----------------------------------------------------------- */

/* ---------------------- TEMA CLARO/ESCURO ---------------------- */

const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

// aplica tema salvo
if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

// alternar tema ao clicar
themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";

  document.documentElement.setAttribute("data-theme", currentTheme);

  localStorage.setItem("theme", currentTheme);
});

/* ---------------------- MENU ATIVO ---------------------- */

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {
  if (link.href.includes(location.pathname.split("/").pop())) {
    link.classList.add("active");
  }
});

/* ---------------------- QUIZ INTERATIVO ---------------------- */

const quizContainer = document.getElementById("quiz");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizResult = document.getElementById("quiz-result");

const quizData = [
  {
    question: "Quem foi o líder do Quilombo dos Palmares?",
    options: ["Nelson Mandela", "Zumbi dos Palmares", "Machado de Assis"],
    answer: "Zumbi dos Palmares"
  },
  {
    question: "Qual personalidade foi a primeira deputada negra do Brasil?",
    options: ["Antonieta de Barros", "Carolina Maria de Jesus", "Elza Soares"],
    answer: "Antonieta de Barros"
  },
  {
    question: "Qual é a data do Dia da Consciência Negra?",
    options: ["15 de Maio", "20 de Novembro", "7 de Setembro"],
    answer: "20 de Novembro"
  }
];

let quizIndex = 0;
let score = 0;

function loadQuiz() {
  quizQuestion.textContent = quizData[quizIndex].question;
  quizOptions.innerHTML = "";

  quizData[quizIndex].options.forEach(option => {
    const btn = document.createElement("button");
    btn.classList.add("quiz-option");
    btn.textContent = option;

    btn.addEventListener("click", () => selectAnswer(option));

    quizOptions.appendChild(btn);
  });
}

function selectAnswer(option) {
  if (option === quizData[quizIndex].answer) {
    score++;
  }

  quizIndex++;

  if (quizIndex < quizData.length) {
    loadQuiz();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  quizContainer.innerHTML = `
    <h3>Resultado</h3>
    <p>Você acertou <strong>${score}</strong> de <strong>${quizData.length}</strong> perguntas!</p>
    <button class="cta-button" onclick="restartQuiz()">Tentar novamente</button>
  `;
}

function restartQuiz() {
  quizIndex = 0;
  score = 0;
  location.reload();
}

// se existir quiz na página, iniciar
if (quizContainer) {
  loadQuiz();
}

/* ---------------------- SUAVIZA ROLAGEM ---------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
