const quizData = [
  {
    question: "Quem foi Zumbi dos Palmares?",
    options: [
      "Líder quilombola símbolo da resistência contra a escravidão",
      "Imperador africano do século XIX",
      "Político brasileiro do século XX",
      "Escritor da Lei Áurea"
    ],
    answer: 0
  },
  {
    question: "Qual é a data oficial do Dia da Consciência Negra?",
    options: ["13 de maio", "7 de setembro", "20 de novembro", "15 de novembro"],
    answer: 2
  },
  {
    question: "Qual lei tornou obrigatório o ensino de História e Cultura Afro-Brasileira?",
    options: ["Lei 10.639/03", "Lei Áurea", "Constituição de 1988", "LDB"],
    answer: 0
  },
  {
    question: "O que significa racismo estrutural?",
    options: [
      "Atos isolados de preconceito",
      "Estruturas sociais que perpetuam desigualdades raciais",
      "Discriminação apenas no esporte",
      "Um movimento cultural afro-brasileiro"
    ],
    answer: 1
  },
  {
    question: "Qual é a importância da Constituição de 1988 para comunidades quilombolas?",
    options: [
      "Reconhecimento das terras quilombolas",
      "Fim da escravidão",
      "Criação da Lei Áurea",
      "Instituição do Dia da Consciência Negra"
    ],
    answer: 0
  }
];

const quizContainer = document.getElementById("quiz-container");
const submitBtn = document.getElementById("submitQuiz");
const resultDiv = document.getElementById("quiz-result");

function loadQuiz() {
  quizData.forEach((q, index) => {
    const questionDiv = document.createElement("div");
    questionDiv.classList.add("quiz-question");

    questionDiv.innerHTML = `
      <h3>${index + 1}. ${q.question}</h3>
      <ul class="quiz-options">
        ${q.options.map((opt, i) => `
          <li>
            <label>
              <input type="radio" name="question${index}" value="${i}">
              ${opt}
            </label>
          </li>`).join("")}
      </ul>
    `;
    quizContainer.appendChild(questionDiv);
  });
}

function checkAnswers() {
  let score = 0;
  quizData.forEach((q, index) => {
    const selected = document.querySelector(`input[name="question${index}"]:checked`);
    if (selected && parseInt(selected.value) === q.answer) {
      score++;
    }
  });
  resultDiv.textContent = `Você acertou ${score} de ${quizData.length} questões.`;
}

loadQuiz();
submitBtn.addEventListener("click", checkAnswers);
