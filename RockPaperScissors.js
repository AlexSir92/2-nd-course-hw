const variants = ['камень', 'ножницы', 'бумага'];

let wins = 0;
let losses = 0;
let draws = 0;

function getWinner(user, computer) {
  if (user === computer) {
    return 'draw';
  }
  if (
    (user === 'камень' && computer === 'ножницы') ||
    (user === 'ножницы' && computer === 'бумага') ||
    (user === 'бумага' && computer === 'камень')
  ) {
    return 'user';
  }
  return 'computer';
}

do {
  let userChoice = prompt('Введите: камень, ножницы или бумага');

  if (userChoice === null) {
    break;
  }

  userChoice = userChoice.toLowerCase().trim();

  if (!variants.includes(userChoice)) {
    alert('Некорректный ввод! Нужно ввести: камень, ножницы или бумага');
    continue;
  }

  const computerChoice = variants[Math.floor(Math.random() * variants.length)];
  const winner = getWinner(userChoice, computerChoice);

  if (winner === 'user') {
    wins++;
  } else if (winner === 'computer') {
    losses++;
  } else {
    draws++;
  }

  const verdict =
    winner === 'user' ? 'Вы победили!' :
    winner === 'computer' ? 'Компьютер победил!' : 'Ничья!';

  alert(`Ваш выбор: ${userChoice}
Выбор компьютера: ${computerChoice}
${verdict}

Счёт — победы: ${wins}, поражения: ${losses}, ничьи: ${draws}`);

} while (confirm('Сыграть ещё раз?'));

alert(`Игра окончена. Итоговый счёт:
Победы: ${wins}
Поражения: ${losses}
Ничьи: ${draws}`);