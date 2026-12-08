// Array of quiz questions and answers (minimum 5 questions)
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Which language is used to style web pages?",
        answer: "css"
    },
    {
        question: "Which keyword is used to declare a variable that cannot be reassigned in JavaScript?",
        answer: "const"
    }
];

// Function to run the quiz
function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        const userAnswer = prompt(quizQuestions[i].question);

        // Handle Cancel or empty input safely before calling string methods
        if (userAnswer === null) {
            alert(`Quiz skipped/cancelled on this question. The correct answer is: ${quizQuestions[i].answer}`);
            continue;
        }

        const cleanedAnswer = userAnswer.toLowerCase().trim();
        const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

        if (cleanedAnswer === correctAnswer) {
            alert("Correct!");
            score++;
        } else {
            alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
        }
    }

    alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
}

// Start the quiz
runQuiz();