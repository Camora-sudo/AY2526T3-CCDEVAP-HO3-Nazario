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
    document.getElementById("answer").value = "";
}

function checkAnswer() {
    let userAnswer = Number(document.getElementById("answer").value);
    let messageDiv = document.getElementById("message");
    let scoreDiv = document.getElementById("score");

    if (userAnswer === correctAnswer) {
        score++;
        scoreDiv.innerHTML = score;
        messageDiv.innerHTML = "Correct!";
        messageDiv.style.color = "green";
    } else {
        messageDiv.innerHTML = "Wrong! Correct answer was " + correctAnswer;
        messageDiv.style.color = "red";
    }

    // Check if player has won
    if (score >= 5) {
        document.getElementById("div-questions").style.display = "none";
        document.getElementById("div-success").style.display = "block";
    }
    else{
        generateQuestion();
    }
}   

function playAgain() {
    score = 0;
    document.getElementById("message").innerHTML = "";
    document.getElementById("div-questions").style.display = "block";
    document.getElementById("div-success").style.display = "none";
    document.getElementById("score").innerHTML = score;
    document.getElementById("message").innerHTML = "";
    generateQuestion();
}

generateQuestion();