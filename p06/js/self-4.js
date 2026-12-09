// 4. Деньги и округление
console.log('(1.005).toFixed(2) =', (1.005).toFixed(2), '(ожидали 1.01)');
console.log('(1.005).toPrecision(20) =', (1.005).toPrecision(20));

function toKopecks(rubles) {
    return Math.round(Number((rubles * 100).toPrecision(15)));
}

function roundMoney(value) {
    return toKopecks(value) / 100;   // расчёт ведётся в целых копейках
}

console.log(roundMoney(1.005));            // 1.01
console.log(roundMoney(2.675));            // 2.68
console.log(roundMoney(0.1 + 0.2));        // 0.3
console.log(roundMoney(1250.5 * 0.85 * 3));