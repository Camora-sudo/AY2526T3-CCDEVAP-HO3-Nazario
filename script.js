let num1, num2, operator, correctAnswer;
let score = 0;

const operators = ['+', '-', '*'];

function generateQuestion() {
    num1 = Math.floor(Math.random() * 11);
    num2 = Math.floor(Math.random() * 11);
    operator = operators[Math.floor(Math.random() * operators.length)];

    switch (operator) {
        case '+':
            correctAnswer = num1 + num2;    
            break;
        case '-':
            correctAnswer = num1 - num2;
            break;
        case '*':
            correctAnswer = num1 * num2;
            break;
    }
    
    let display = document.getElementById("question");
    display.innerHTML = num1 + " " + operator + " " + num2;
}

function checkAnswer() {
    let userAnswer = Number(document.getElementById("answer").value);
    let messageDiv = document.getElementById("message");
    let scoreDiv = document.getElementById("score");

    let savedAnswer = correctAnswer; //save correct answer before generating next question

    generateQuestion();

    if (userAnswer === savedAnswer) {
        score++;
        scoreDiv.innerHTML = score;
        messageDiv.innerHTML = "Correct!";
        messageDiv.style.color = "green";
    } else {
        messageDiv.innerHTML = "Wrong! Correct answer was " + savedAnswer;
        messageDiv.style.color = "red";
    }

    // Clear the input
    document.getElementById("answer").value = "";

    // Check if player has won
    if (score >= 5) {
        document.getElementById("div-questions").style.display = "none";
        document.getElementById("div-success").style.display = "block";
    }
}   

function playAgain() {
    score = 0;
    document.getElementById("score").innerHTML = 0;
    document.getElementById("message").innerHTML = "";
    document.getElementById("div-questions").style.display = "block";
    document.getElementById("div-success").style.display = "none";
    generateQuestion();
}

generateQuestion();