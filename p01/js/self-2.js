// 2. Итоговая цена в копейках
const priceKop = 125050;       // 1250,50 ₽
const discountPercent = 15;

const discountedKop = Math.round(priceKop * (100 - discountPercent) / 100);
const totalKop = discountedKop * 3;

console.log('цена со скидкой:', (discountedKop / 100).toFixed(2), '₽');
console.log('за 3 шт.:', (totalKop / 100).toFixed(2), '₽');

/*
 0.1 + 0.2 не равно 0.3, потому что числа хранятся в двоичном формате IEEE 754.
 Дробь 0.1 в двоичной системе бесконечна (как 1/3 в десятичной), поэтому хранится
 с округлением; при сложении ошибки складываются: получается 0.30000000000000004.
 Поэтому деньги хранят в целых копейках.
*/
console.log(0.1 + 0.2, 0.1 + 0.2 === 0.3);