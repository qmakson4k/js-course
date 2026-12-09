// 1. Библиотека расчётов: каждая функция тремя способами

// formatPrice -> "1 250,50 ₽"
function formatPriceDecl(value) {
    const [int, frac] = value.toFixed(2).split('.');
    return int.replace(/\B(?=(\d{3})+$)/g, ' ') + ',' + frac + ' ₽';
}
const formatPriceExpr = function (value) {
    const [int, frac] = value.toFixed(2).split('.');
    return int.replace(/\B(?=(\d{3})+$)/g, ' ') + ',' + frac + ' ₽';
};
const formatPriceArrow = (value) => {
    const [int, frac] = value.toFixed(2).split('.');
    return int.replace(/\B(?=(\d{3})+$)/g, ' ') + ',' + frac + ' ₽';
};

// applyDiscount
function applyDiscountDecl(price, percent = 0) {
    return price - price * percent / 100;
}
const applyDiscountExpr = function (price, percent = 0) {
    return price - price * percent / 100;
};
const applyDiscountArrow = (price, percent = 0) => price - price * percent / 100;

// withVat
function withVatDecl(price, rate = 20) {
    return price + price * rate / 100;
}
const withVatExpr = function (price, rate = 20) {
    return price + price * rate / 100;
};
const withVatArrow = (price, rate = 20) => price + price * rate / 100;

/*
 Какая форма где уместна:
 - Function Declaration: основные именованные функции библиотеки; их можно
   вызывать до объявления (hoisting), удобно держать вспомогательные внизу файла.
 - Function Expression: когда функцию нужно положить в переменную или
   создать по условию; вызывать можно только после строки объявления.
 - Стрелочная функция: короткие callback'и и однострочные вычисления;
   у неё нет своих this и arguments.
*/

console.log(formatPriceDecl(1250.5), formatPriceExpr(1250.5), formatPriceArrow(1250.5));
console.log(applyDiscountDecl(1000, 15), applyDiscountExpr(1000, 15), applyDiscountArrow(1000));
console.log(withVatDecl(1000), withVatExpr(1000, 10), withVatArrow(1000));