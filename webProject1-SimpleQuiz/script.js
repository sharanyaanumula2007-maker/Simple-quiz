const questions=[
    {
        question: "What does HTML stand for?",
        answers: [
            {text:"Hyper Trainer Marking Language",correct: false},
            {text:"Hyper Text Markup Language",correct: true},
            {text:"Hyper Text Marketing Language",correct:false},
            {text:"Hyper Tool Multi Language",correct:false},
        ]
    },
    {
        question: "Which tag is used to create a hyperlink in HTML?",
        answers: [
            {text:"link",correct: false},
            {text:"href",correct: false},
            {text:"a",correct:true},
            {text:"hyper",correct:false},
        ]
    },
    {
        question: "Which HTML tag is used to create a line break?",
        answers: [
            {text:"break",correct: false},
            {text:"lb",correct: false},
            {text:"br",correct:true},
            {text:"line",correct:false},
        ]
    },
    {
        question: "Which attribute is used to specify the URL of a link?",
        answers: [
            {text:"link",correct: false},
            {text:"src",correct: false},
            {text:"url",correct:false},
            {text:"href",correct:true},
        ]
    },
    {
        question: "Which HTML tag contains the webpage title?",
        answers: [
            {text:"title",correct: true},
            {text:"meta",correct: false},
            {text:"body",correct:false},
            {text:"head",correct:false},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex =0 ;
let score =0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="Next";
    showQuestion();
}
function showQuestion(){
    resetState();
    let currentQuestion= questions[currentQuestionIndex];
    let questionNo= currentQuestionIndex+1;
    questionElement.innerHTML=questionNo+". "+currentQuestion.question;

    currentQuestion.answers.forEach(answer =>{
        const button=document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer);
    });
}

function resetState(){
    nextButton.style.display="none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function selectAnswer(e){
    const selectedBtn= e.target;
    const  isCorrect= selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled=true;
    });
    nextButton.style.display="block";
}

function showScore(){
    resetState();
    questionElement.innerHTML =`You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML="Play Again";
    nextButton.style.display ="block";
}


function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}


nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});
startQuiz();
