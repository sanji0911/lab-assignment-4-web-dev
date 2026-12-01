// Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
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
        question: "Who is the President of Russia?",
        answer: "vladimir putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    }
];

// Function to run the quiz
function runQuiz() {

    let score = 0;

    // Loop through questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Take user input
        let userAnswer = prompt(quizQuestions[i].question);

        // Convert input to lowercase and remove spaces
        userAnswer = userAnswer.toLowerCase().trim();

        // Check answer
        if (userAnswer === quizQuestions[i].answer) {
            alert("Correct Answer!");
            score++;
        } else {
            alert("Wrong Answer! Correct answer is: " +
                quizQuestions[i].answer);
        }
    }

    // Display final score
    alert("Quiz Over! Your final score is " +
        score + " out of " + quizQuestions.length);
}

// Start the quiz
runQuiz();
