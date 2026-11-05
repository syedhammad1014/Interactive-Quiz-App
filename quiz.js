const questions = [
    {
        q: "What evaluation metric is especially critical for imbalanced classification like fraud detection?",
        options: ["ROC-AUC & F1-Score", "Mean Absolute Error", "R-squared", "Silhouette Score"],
        answer: 0
    },
    {
        q: "Which technique is primarily used to explain model feature contributions in tree-based ML models?",
        options: ["SHAP (Shapley Additive exPlanations)", "MinMax Scaling", "One-Hot Encoding", "DBSCAN"],
        answer: 0
    },
    {
        q: "In Generative AI, what is Retrieval-Augmented Generation (RAG)?",
        options: ["Retrieving external knowledge before LLM generation", "Fine-tuning weights via backpropagation", "Random sampling of tokens", "Gradient clipping"],
        answer: 0
    },
    {
        q: "Which algorithm is an unsupervised dimensionality reduction method?",
        options: ["Principal Component Analysis (PCA)", "Logistic Regression", "Random Forest", "Support Vector Classifier"],
        answer: 0
    },
    {
        q: "In web development, what CSS property handles glassmorphic background blurs?",
        options: ["backdrop-filter", "background-blur", "filter: glass()", "box-shadow: blur()"],
        answer: 0
    }
];

let currentIndex = 0;
let score = 0;
let timer = null;
let timeLeft = 15;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCounter = document.getElementById('question-counter');
const timeLeftSpan = document.getElementById('time-left');

document.getElementById('btn-start').addEventListener('click', startQuiz);
document.getElementById('btn-restart').addEventListener('click', startQuiz);

function startQuiz() {
    currentIndex = 0;
    score = 0;
    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    clearInterval(timer);
    timeLeft = 15;
    timeLeftSpan.innerText = timeLeft;
    timer = setInterval(() => {
        timeLeft--;
        timeLeftSpan.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);

    const current = questions[currentIndex];
    questionCounter.innerText = `Question ${currentIndex + 1}/${questions.length}`;
    questionText.innerText = current.q;
    optionsContainer.innerHTML = '';

    current.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => selectOption(idx, btn);
        optionsContainer.appendChild(btn);
    });
}

function selectOption(selectedIdx, btn) {
    clearInterval(timer);
    const correctIdx = questions[currentIndex].answer;
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach(b => b.disabled = true);

    if (selectedIdx === correctIdx) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
        buttons[correctIdx].classList.add('correct');
    }

    setTimeout(nextQuestion, 1200);
}

function nextQuestion() {
    currentIndex++;
    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    document.getElementById('final-score').innerText = score;
    document.getElementById('total-questions').innerText = questions.length;
    
    const msg = document.getElementById('score-message');
    if (score === questions.length) {
        msg.innerText = "🌟 Flawless! You're a true AI & Engineering Master!";
    } else if (score >= 3) {
        msg.innerText = "🎉 Great job! Solid engineering foundation.";
    } else {
        msg.innerText = "💪 Keep learning and practicing!";
    }
}
