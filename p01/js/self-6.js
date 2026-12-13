// 6. Каталог в массиве: только циклы, без методов массивов
const prices = [990, 1250, 430, 2100, 760, 1500, 300, 880];

let sum = 0;
let max = prices[0];
for (let i = 0; i < prices.length; i++) {
    sum += prices[i];
    if (prices[i] > max) max = prices[i];
}
const average = sum / prices.length;
console.log('сумма:', sum, 'максимум:', max, 'средняя:', average);

for (const price of prices) {
    if (price > average) console.log('дороже средней:', price);
}

let firstIndex = -1;
for (let i = 0; i < prices.length; i++) {
    if (prices[i] > 1000) {
        firstIndex = i;
        break;
    }
}
console.log('индекс первой цены выше 1000:', firstIndex);