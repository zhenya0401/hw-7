let numbers = [1, 2, 3];
numbers[1] = 10;

console.log(numbers);

let strings = ["яблуко", "груша", "слива"];
strings.push("банан");

console.log(strings);

let numbers = [1, 2, 3, 4, 5];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

console.log("Сума:", sum);

let numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

let words = ["кіт", "собака", "автомобіль", "ліс", "телефон"];

for (let i = 0; i < words.length; i++) {
    if (words[i].length > 5) {
        console.log(words[i]);
    }
}

let numbers = [5, 12, 8, 25, 3, 17, 9, 40, 2, 11];

let max = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
}

console.log("Максимальне значення:", max);

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(numbers[i]);
    }
}