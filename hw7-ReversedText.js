const text = prompt('Введите текст:');

if (text === null) {
    alert('Ввод отменён.');
} else {
    const reversed = text.split('').reverse().join('');
    alert('Перевёрнутый текст: ' + reversed);
}