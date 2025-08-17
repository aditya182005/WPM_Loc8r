const quizData = [
  {
    question: "What does the 'M' in MEAN stack stand for?",
    a: "MySQL",
    b: "MongoDB",
    c: "MariaDB",
    d: "Microsoft SQL",
    correct: "b",
  },
  {
    question: "Which framework is used for the 'A' in MEAN?",
    a: "Angular",
    b: "ASP.NET",
    c: "Ajax",
    d: "Ant Design",
    correct: "a",
  },
  {
    question: "Which runtime is represented by 'N' in MEAN?",
    a: "Nginx",
    b: "Node.js",
    c: "Next.js",
    d: "NestJS",
    correct: "b",
  },
  {
    question: "In MEAN, Express.js is mainly used for:",
    a: "Frontend design",
    b: "Database queries",
    c: "Server-side routing and APIs",
    d: "Hosting static files only",
    correct: "c",
  },
  {
    question: "Which database is commonly used in the MEAN stack?",
    a: "PostgreSQL",
    b: "SQLite",
    c: "MongoDB",
    d: "Oracle",
    correct: "c",
  },
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const questionEl = document.getElementById("question");
  const answers = document.querySelectorAll(".answer-btn");

  const current = quizData[currentQuestion];
  questionEl.textContent = current.question;

  answers.forEach((btn) => {
    const answerKey = btn.getAttribute("data-answer");
    btn.textContent = current[answerKey];
    btn.classList.remove("correct", "wrong");
    btn.disabled = false;
  });

  document.getElementById("next-btn").style.display = "none";
}

function selectAnswer(answer) {
  const correct = quizData[currentQuestion].correct;
  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((btn) => {
    btn.disabled = true;
    if (btn.getAttribute("data-answer") === correct) {
      btn.classList.add("correct");
    }
    if (btn.getAttribute("data-answer") === answer && answer !== correct) {
      btn.classList.add("wrong");
    }
  });

  if (answer === correct) {
    score++;
  }

  document.getElementById("next-btn").style.display = "inline-block";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  const quiz = document.getElementById("quiz");
  quiz.innerHTML = `<h2>You scored ${score}/${quizData.length}</h2>
                    <button onclick="location.reload()">Restart</button>`;
}

loadQuestion();
