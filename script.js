const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "High Text Machine Language", correct: false },
            { text: "Hyper Transfer Markup Language", correct: false },
            { text: "Hyper Tool Multi Language", correct: false }
        ]
    },
    {
        question: "Which language is used to style web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "Python", correct: false },
            { text: "Java", correct: false }
        ]
    },
    {
        question: "Which language is used to make web pages interactive?",
        answers: [
            { text: "HTML", correct: false },
            { text: "JavaScript", correct: true },
            { text: "CSS", correct: false },
            { text: "SQL", correct: false }
        ]
    },
    {
        question: "Which company developed Java?",
        answers: [
            { text: "Microsoft", correct: false },
            { text: "Google", correct: false },
            { text: "Sun Microsystems", correct: true },
            { text: "Apple", correct: false }
        ]
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        answers: [
            { text: "<<!-- -->>", correct: false },
            { text: "//", correct: true },
            { text: "**", correct: false },
            { text: "##", correct: false }
        ]
    },
    {
        question: "Which HTML tag is used for the largest heading?",
        answers: [
            { text: "h6", correct: false },
            { text: "head", correct: false },
            { text: "h1", correct: true },
            { text: "heading", correct: false }
        ]
    },
    {
        question: "Which CSS property changes text color?",
        answers: [
            { text: "background", correct: false },
            { text: "font-style", correct: false },
            { text: "color", correct: true },
            { text: "text-align", correct: false }
        ]
    },
    {
        question: "Which HTML tag is used to insert an image?",
        answers: [
            { text: "img", correct: true },
            { text: "image", correct: false },
            { text: "picture", correct: false },
            { text: "src", correct: false }
        ]
    },
    {
        question: "Which JavaScript keyword declares a constant?",
        answers: [
            { text: "let", correct: false },
            { text: "const", correct: true },
            { text: "var", correct: false },
            { text: "static", correct: false }
        ]
    },
    {
        question: "Which method prints output in the browser console?",
        answers: [
            { text: "print()", correct: false },
            { text: "console.log()", correct: true },
            { text: "document.write()", correct: false },
            { text: "display()", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const questionNumber = document.getElementById("question-number");
const totalQuestions = document.getElementById("total-questions");

const quizBox = document.querySelector(".quiz-box");
const resultBox = document.querySelector(".result-box");
const scoreText = document.getElementById("score");
const restartButton = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;

totalQuestions.innerText = questions.length;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;

    quizBox.style.display = "block";
    resultBox.style.display = "none";

    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {

    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    questionNumber.innerText = currentQuestionIndex + 1;

    questionElement.innerHTML = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerHTML = answer.text;

        button.classList.add("btn");

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click",selectAnswer);

        answerButtons.appendChild(button);

    });

}

function resetState(){

    nextButton.style.display = "none";

    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }

}

function selectAnswer(e){

    const selectedBtn = e.target;

    const isCorrect = selectedBtn.dataset.correct === "true";

    if(isCorrect){

        selectedBtn.classList.add("correct");

        score++;

    }else{

        selectedBtn.classList.add("wrong");

    }

    Array.from(answerButtons.children).forEach(button=>{

        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }

        button.disabled=true;

    });

    nextButton.style.display="block";

}

function showScore(){

    quizBox.style.display="none";

    resultBox.style.display="block";

    scoreText.innerHTML=`${score} / ${questions.length}`;

}

function handleNextButton(){

    currentQuestionIndex++;

    if(currentQuestionIndex<questions.length){

        showQuestion();

    }else{

        showScore();

    }

}

nextButton.addEventListener("click",()=>{

    handleNextButton();

});

restartButton.addEventListener("click",()=>{

    startQuiz();

});

startQuiz();