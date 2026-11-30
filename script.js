const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "High Text Machine Language", correct: false },
            { text: "Hyper Tool Multi Language", correct: false },
            { text: "Home Text Markup Language", correct: false }
        ]
    },
    {
        question: "Which language is used for styling websites?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "JavaScript", correct: false },
            { text: "Python", correct: false }
        ]
    },
    {
        question: "Which language makes websites interactive?",
        answers: [
            { text: "CSS", correct: false },
            { text: "HTML", correct: false },
            { text: "JavaScript", correct: true },
            { text: "SQL", correct: false }
        ]
    },
    {
        question: "Which HTML tag is used for a heading?",
        answers: [
            { text: "<p>", correct: false },
            { text: "<h1>", correct: true },
            { text: "<img>", correct: false },
            { text: "<br>", correct: false }
        ]
    },
    {
        question: "Which CSS property changes text color?",
        answers: [
            { text: "background", correct: false },
            { text: "font-size", correct: false },
            { text: "color", correct: true },
            { text: "margin", correct: false }
        ]
    },
    {
        question: "Which symbol is used for an ID selector in CSS?",
        answers: [
            { text: ".", correct: false },
            { text: "#", correct: true },
            { text: "*", correct: false },
            { text: "&", correct: false }
        ]
    },
    {
        question: "Which keyword declares a constant in JavaScript?",
        answers: [
            { text: "var", correct: false },
            { text: "let", correct: false },
            { text: "const", correct: true },
            { text: "fixed", correct: false }
        ]
    },
    {
        question: "Which method selects an element by ID?",
        answers: [
            { text: "getElementById()", correct: true },
            { text: "getClass()", correct: false },
            { text: "queryById()", correct: false },
            { text: "selectId()", correct: false }
        ]
    },
    {
        question: "Which HTML tag is used to add an image?",
        answers: [
            { text: "<link>", correct: false },
            { text: "<img>", correct: true },
            { text: "<image>", correct: false },
            { text: "<src>", correct: false }
        ]
    },
    {
        question: "Which method prints output in the browser console?",
        answers: [
            { text: "print()", correct: false },
            { text: "show()", correct: false },
            { text: "console.log()", correct: true },
            { text: "display()", correct: false }
        ]
    }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const progress= document.getElementById("progress-bar");
const questionCout= document.getElementById("question-count");

let currentQuestionIndex = 0;
let score = 0;
const scoreDisplay =
document.createElement("p");
scoreDisplay.textContent ="Score:0";
document.querySelector("header").appendChild(scoreDisplay);
function showQuestion() {

    let currentQuestion = questions[currentQuestionIndex];
  // Update Question Count
questionCout.textContent =
    "Question " + (currentQuestionIndex + 1) +
    " of " + questions.length;
    questionElement.textContent = currentQuestion.question;

    answerButtons.innerHTML = "";

    nextButton.disabled = true;

    currentQuestion.answers.forEach(function(answer) {

        const button = document.createElement("button");

        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.addEventListener("click", function() {

            if (answer.correct) {
                button.style.backgroundColor = "#90ee90";
                score++;
                scoreDisplay.textContent="score:"+ score;
            } 
            else{
                button.style.backgroundColor ="#ff9999";
            }
            // Show correct answer
            currentQuestion.answers.forEach(function(item, index) {

                if (item.correct) {
                    answerButtons.children[index].style.backgroundColor = "#90ee90";
                }

            });
             //Update Progress Bar
             let progressPercent=
             ((currentQuestionIndex + 1)/ questions.length)* 100;
             progress.style.width= progressPercent + "%";
            // Disable all options
            Array.from(answerButtons.children).forEach(function(btn) {
                btn.disabled = true;
            });

            nextButton.disabled = false;

        });

        answerButtons.appendChild(button);

    });

}

nextButton.addEventListener("click", function() {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        questionElement.textContent = "Quiz Completed!";

        answerButtons.innerHTML = "";

        nextButton.style.display = "none";
        const result=
        document.createElement("p")
        result.textContent=
        "Your Score:" +score + "/" + questions.length;
        answerButtons.appendChild(result);
        const restartButton =
        document.createElement("button");
        restartButton.textContent = "Restart Quiz";
        restartButton.classList.add("answer-btn");
        answerButtons.appendChild(restartButton);
        restartButton.addEventListener("click",function() {
            currentQuestionIndex = 0;
            score = 0;
            scoreDisplay.textContent = "Score: 0";
            progress.style.width ="0%";
            nextButton.style.display ="block";
            showQuestion();
        });
    }

});

showQuestion();