// Задание 1
//let str = 'js';
//str = str.toUpperCase();
//console.log(str);

// Задание 2
//function filterByPrefix(arr, prefix) {
//  return arr.filter(str => str.toLowerCase().startsWith(prefix.toLowerCase()));
//}

//const words = ['Apple', 'apricot', 'Banana', 'application', 'Avocado'];
//const prefix = 'ap';

//console.log(filterByPrefix(words, prefix));

// Задание 3
//const num = 32.58884;

//console.log(Math.floor(num));
//console.log(Math.ceil(num));
//console.log(Math.round(num));

// Задание 4
//console.log(Math.min(52, 53, 49, 77, 21, 32));
//console.log(Math.max(52, 53, 49, 77, 21, 32));

// Задание 5
//function getRandomNumber() {
//    return Math.floor(Math.random() * 10) + 1;
//}
//console.log(getRandomNumber());

// Задание 6
//function getRandomArray(number) {
//  const arr = [];

//  for (let i = 0; i < number / 2; i++) {
//    const num = Math.floor(Math.random() * (number + 1));
//    arr.push(num);
//  }

//  return arr;
//}

//console.log(getRandomArray(10));

// Задание 7
//function getRandomInt(min, max) {
//  return Math.floor(Math.random() * (max - min + 1)) + min;
//}

//console.log(getRandomInt(3, 7));

// Задание 8
//console.log(new Date());

// Задание 9
//const currentDate = new Date();

//const futureDate = new Date(currentDate);
//futureDate.setDate(futureDate.getDate() + 73);

//console.log('Текущая дата:', currentDate);
//console.log('Дата через 73 дня:', futureDate);

// Задание 10
function formatDate(date) {
  const months = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];
  const weekdays = [
    'воскресенье', 'понедельник', 'вторник', 'среда',
    'четверг', 'пятница', 'суббота'
  ];

  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  const weekday = weekdays[date.getDay()];

  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `Дата: ${day} ${month} ${year} — это ${weekday}.
Время: ${hours}:${minutes}:${seconds}`;
}

console.log(formatDate(new Date()));