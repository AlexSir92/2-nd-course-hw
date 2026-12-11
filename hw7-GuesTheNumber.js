const secretNumber = Math.floor(Math.random() * 100) + 1;

let isGuessed = false;

while (!isGuessed) {
    const userAnswer = prompt('Угадай число от 1 до 100:', '');

    if (userAnswer === null) {
        alert(`Игра прервана. Загаданное число было: ${secretNumber}`);
        break;
    }

    if (userAnswer.trim() === '') {
        alert('Вы ничего не ввели. Введите целое число от 1 до 100.');
        continue;
    }

    const number = Number(userAnswer);

    if (Number.isNaN(number) || !Number.isInteger(number)) {
        alert('Некорректный ввод. Введите целое число.');
        continue;
    }

    if (number < 1 || number > 100) {
        alert('Число должно быть в диапазоне от 1 до 100.');
        continue;
    }

    if (number < secretNumber) {
        alert('Загаданное число больше.');
    } else if (number > secretNumber) {
        alert('Загаданное число меньше.');
    } else {
        isGuessed = true;
        alert(`Поздравляю! Ты угадал число ${secretNumber}!`);
    }
}