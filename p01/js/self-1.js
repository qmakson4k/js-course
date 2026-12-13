// 1. Товар в переменных
const productName = 'Клавиатура';
const price = 1250;
const stock = 12;
const discountPercent = 15;
const inStock = stock > 0;

/*
 Признак «в наличии» лучше вычислять из количества, а не хранить отдельно:
 если хранить его отдельно, данные могут разойтись (stock = 0, а inStock = true).
 Вычисляемое значение не может устареть, у данных остаётся один источник правды.
*/

console.log(productName, typeof productName);
console.log(price, typeof price);
console.log(stock, typeof stock);
console.log(discountPercent, typeof discountPercent);
console.log(inStock, typeof inStock);