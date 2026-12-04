const questionBank = [
    {
        category: "SCIENCE",
        question: "Which part of a plant takes in most of the water from the soil?",
        answers: ["Leaves", "Roots", "Stem", "Flowers"],
        correct: 1,
        explanation: "Roots absorb water and minerals from the soil."
    },
    {
        category: "TECHNOLOGY",
        question: "What does the 'https' in a website address indicate?",
        answers: ["The site is popular", "The page loads faster", "The connection is encrypted", "The site has no adverts"],
        correct: 2,
        explanation: "HTTPS uses encryption to help protect information sent between your browser and a website."
    },
    {
        category: "GEOGRAPHY",
        question: "Which is the largest ocean on Earth?",
        answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3,
        explanation: "The Pacific Ocean is the largest and deepest of Earth's ocean basins."
    },
    {
        category: "NATURE",
        question: "Which animal has three hearts?",
        answers: ["Octopus", "Dolphin", "Crocodile", "Penguin"],
        correct: 0,
        explanation: "An octopus has three hearts: two pump blood to the gills and one pumps it around the body."
    },
    {
        category: "SPACE",
        question: "Which planet is known for its prominent ring system?",
        answers: ["Mars", "Saturn", "Mercury", "Venus"],
        correct: 1,
        explanation: "Saturn's rings are made mostly of countless pieces of ice and rock."
    },
    {
        category: "HISTORY",
        question: "The ancient city of Petra is located in which modern-day country?",
        answers: ["Egypt", "Greece", "Jordan", "Turkey"],
        correct: 2,
        explanation: "Petra, famous for its rock-cut architecture, is in southern Jordan."
    },
    {
        category: "EVERYDAY SCIENCE",
        question: "Why does ice float on liquid water?",
        answers: ["It contains trapped air", "It is colder", "It has less mass", "It is less dense"],
        correct: 3,
        explanation: "Water expands as it freezes, making ice less dense than liquid water."
    },
    {
        category: "LITERATURE",
        question: "Who wrote the novel 'Things Fall Apart'?",
        answers: ["Chinua Achebe", "Ngũgĩ wa Thiong'o", "Wole Soyinka", "Ben Okri"],
        correct: 0,
        explanation: "Nigerian author Chinua Achebe published Things Fall Apart in 1958."
    },
    {
        category: "MATHEMATICS",
        question: "What is the only even prime number?",
        answers: ["0", "2", "4", "6"],
        correct: 1,
        explanation: "Two is prime because its only positive divisors are 1 and 2."
    },
    {
        category: "TECHNOLOGY",
        question: "Which of these is a programming language used to make web pages interactive?",
        answers: ["HTML", "CSS", "JavaScript", "JPEG"],
        correct: 2,
        explanation: "JavaScript is commonly used to add behaviour and interactivity to web pages."
    },
    {
        category: "ANIMALS",
        question: "What is a group of flamingos commonly called?",
        answers: ["A pride", "A pack", "A school", "A flamboyance"],
        correct: 3,
        explanation: "A group of flamingos is known as a flamboyance."
    },
    {
        category: "FOOD",
        question: "Which of these is botanically a berry?",
        answers: ["Banana", "Strawberry", "Raspberry", "Cherry"],
        correct: 0,
        explanation: "Botanically, bananas are berries. Strawberries are not true berries."
    }
];

const TOTAL_QUESTIONS = 10;
const LETTERS = ["A", "B", "C", "D"];

const questionCount = document.getElementById("question-count");
const scoreLabel = document.querySelector("#score-label strong");
const progressTrack = document.getElementById("progress-track");
const progressFill = document.getElementById("progress-fill");
const categoryLabel = document.getElementById("category-label");
const questionText = document.getElementById("question-text");
const answerList = document.getElementById("answer-list");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const quizView = document.getElementById("quiz-view");
const resultView = document.getElementById("result-view");

let quizQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;

function shuffle(items) {
    const shuffled = [...items];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function startQuiz() {
    quizQuestions = shuffle(questionBank).slice(0, TOTAL_QUESTIONS);
    currentIndex = 0;
    score = 0;
    answered = false;

    quizView.hidden = false;
    resultView.hidden = true;
    renderQuestion();
}

function renderQuestion() {
    const question = quizQuestions[currentIndex];
    answered = false;

    questionCount.textContent = `QUESTION ${String(currentIndex + 1).padStart(2, "0")} / ${TOTAL_QUESTIONS}`;
    scoreLabel.textContent = score;
    categoryLabel.textContent = question.category;
    questionText.textContent = question.question;
    answerList.replaceChildren();

    feedback.textContent = "";
    feedback.className = "feedback";
    nextButton.disabled = true;
    nextButton.innerHTML = currentIndex === TOTAL_QUESTIONS - 1
        ? 'See results <span aria-hidden="true">→</span>'
        : 'Next question <span aria-hidden="true">→</span>';

    const progress = (currentIndex / TOTAL_QUESTIONS) * 100;
    progressFill.style.width = `${progress}%`;
    progressTrack.setAttribute("aria-valuenow", String(currentIndex));

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-button";
        button.innerHTML = `<span class="answer-letter">${LETTERS[index]}</span><span></span>`;
        button.querySelector("span:last-child").textContent = answer;
        button.addEventListener("click", () => selectAnswer(index));
        answerList.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;
    const question = quizQuestions[currentIndex];
    const buttons = [...answerList.querySelectorAll("button")];
    const isCorrect = selectedIndex === question.correct;

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        } else if (index === selectedIndex) {
            button.classList.add("incorrect");
        }
    });

    if (isCorrect) {
        score++;
        feedback.textContent = `Correct. ${question.explanation}`;
        feedback.classList.add("is-correct");
    } else {
        feedback.textContent = `Not quite. ${question.explanation}`;
        feedback.classList.add("is-incorrect");
    }

    scoreLabel.textContent = score;
    nextButton.disabled = false;
}

function showResults() {
    quizView.hidden = true;
    resultView.hidden = false;

    progressFill.style.width = "100%";
    progressTrack.setAttribute("aria-valuenow", String(TOTAL_QUESTIONS));

    const missed = TOTAL_QUESTIONS - score;
    const percentage = score / TOTAL_QUESTIONS;

    let title = "Good effort.";
    let message = "Every quiz is a chance to pick up something new. Fancy another round?";

    if (percentage === 1) {
        title = "Perfect score!";
        message = "Every answer was right. You clearly know your stuff.";
    } else if (percentage >= 0.8) {
        title = "Excellent work.";
        message = "A strong round. You have a good range of knowledge.";
    } else if (percentage >= 0.5) {
        title = "Nicely done.";
        message = "You got more than a few right. Keep that curiosity going.";
    }

    document.getElementById("result-title").textContent = title;
    document.getElementById("result-score").innerHTML = `${score} <span>/ ${TOTAL_QUESTIONS}</span>`;
    document.getElementById("result-copy").textContent = message;
    document.getElementById("correct-count").textContent = score;
    document.getElementById("missed-count").textContent = missed;
}

nextButton.addEventListener("click", () => {
    if (!answered) return;

    if (currentIndex < TOTAL_QUESTIONS - 1) {
        currentIndex++;
        renderQuestion();
    } else {
        showResults();
    }
});

document.getElementById("restart-button").addEventListener("click", startQuiz);

startQuiz();
