const quiz = [
    {
        question: "Какой цвет небо?",
        options: ["1. Красный", "2. Синий", "3. Зеленый"],
        correctAnswer: 2 // номер правильного ответа
    },
    {
        question: "Сколько дней в неделе?",
        options: ["1. Шесть", "2. Семь", "3. Восемь"],
        correctAnswer: 2
    },
    {
        question: "Сколько у человека пальцев на одной руке?",
        options: ["1. Четыре", "2. Пять", "3. Шесть"],
        correctAnswer: 2
    }
];

let correctCount = 0;
let gameCancelled = false;

for (let i = 0; i < quiz.length; i++) {
    const questionText = quiz[i].question + '\n' + quiz[i].options.join('\n');
    const maxOption = quiz[i].options.length;
    let userAnswer;
    let number;

    while (true) {
        userAnswer = prompt(questionText, '');

        if (userAnswer === null) {
            gameCancelled = true;
            break;
        }

        if (userAnswer.trim() === '') {
            alert('Вы ничего не ввели. Введите номер варианта ответа.');
            continue;
        }

        number = Number(userAnswer);

        if (Number.isNaN(number) || !Number.isInteger(number)) {
            alert('Некорректный ввод. Введите целое число — номер варианта.');
            continue;
        }

        if (number < 1 || number > maxOption) {
            alert(`Нет такого варианта. Введите число от 1 до ${maxOption}.`);
            continue;
        }

        break;
    }

    if (gameCancelled) break;

    if (number === quiz[i].correctAnswer) {
        correctCount++;
    }
}

if (gameCancelled) {
    alert('Игра прервана. Правильных ответов: ' + correctCount);
} else {
    alert('Правильных ответов: ' + correctCount + ' из ' + quiz.length);
}