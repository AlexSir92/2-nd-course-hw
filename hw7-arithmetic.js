function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateTask() {
    const operations = ['+', '-', '*', '/'];
    const operation = operations[getRandomInt(0, 3)];
    let a, b, answer;

    switch (operation) {
        case '+':
            a = getRandomInt(1, 50);
            b = getRandomInt(1, 50);
            answer = a + b;
            break;
        case '-':
            a = getRandomInt(1, 50);
            b = getRandomInt(1, a);
            answer = a - b;
            break;
        case '*':
            a = getRandomInt(2, 10);
            b = getRandomInt(2, 10);
            answer = a * b;
            break;
        case '/':
            b = getRandomInt(2, 10);
            answer = getRandomInt(2, 10);
            a = b * answer;
            break;
    }

    return {
        question: `${a} ${operation} ${b}`,
        correctAnswer: answer
    };
}

const tasksCount = 5;
let correctCount = 0;
let gameCancelled = false;

for (let i = 0; i < tasksCount; i++) {
    const task = generateTask();
    let userAnswer;
    let number;

    while (true) {
        userAnswer = prompt(`Задача ${i + 1} из ${tasksCount}:\nСколько будет ${task.question}?`, '');

        if (userAnswer === null) {
            gameCancelled = true;
            break;
        }

        if (userAnswer.trim() === '') {
            alert('Вы ничего не ввели. Введите число.');
            continue;
        }

        number = Number(userAnswer);

        if (Number.isNaN(number)) {
            alert('Некорректный ввод. Введите число.');
            continue;
        }

        break;
    }

    if (gameCancelled) break;

    if (number === task.correctAnswer) {
        correctCount++;
        alert('Верно! 👍');
    } else {
        alert(`Неверно. Правильный ответ: ${task.correctAnswer}`);
    }
}

if (gameCancelled) {
    alert('Игра прервана. Правильных ответов: ' + correctCount);
} else {
    alert(`Игра окончена! Правильных ответов: ${correctCount} из ${tasksCount}`);
}