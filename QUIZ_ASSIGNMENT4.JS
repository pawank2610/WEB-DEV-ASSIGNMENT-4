// ===============================
//  QUIZ QUESTIONS ARRAY (10 Mixed Questions)
// ===============================
const quizQuestions = [
    // General Knowledge
    { question: "Who is known as the Father of the Nation (India)?", answer: "mahatma gandhi" },
    { question: "Which is the national animal of India?", answer: "tiger" },
    

    // Science
    { question: "Which gas do humans need to breathe?", answer: "oxygen" },
    { question: "Which planet is known as the Red Planet?", answer: "mars" },

    // Mathematics
    { question: "What is 12 + 28?", answer: "40" },
    { question: "What is the square root of 81?", answer: "9" },
  

    // Computers / Technology
    { question: "HTML stands for?", answer: "hyper text markup language" },
    { question: "What is the extension of JavaScript file?", answer: ".js" },
    

    // World Facts
    { question: "Which is the largest ocean on Earth?", answer: "pacific ocean" },
    { question: "What is the currency of Japan?", answer: "yen" },
    
];


// ===============================
//  FUNCTION TO RUN THE QUIZ
// ===============================
function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt((i+1) + ". " + quizQuestions[i].question);

        if (userAnswer === null) {
            alert("Quiz cancelled ❌");
            return;
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct! 🎉");
        } else {
            alert("Incorrect ❌\nCorrect answer: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed! 🎯\nYour Score: " + score + " / " + quizQuestions.length);
}

