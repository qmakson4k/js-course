// 5. Преобразования
function parsePrice(text) {
    const cleaned = text.replace(/[^\d,.-]/g, '').replace(',', '.');
    if (cleaned === '') return NaN;   // Number('') вернул бы 0, а не NaN
    return Number(cleaned);
}

console.log(parsePrice('1 250,50 ₽'));   // 1250.5
console.log(parsePrice('990₽'));         // 990
console.log(parsePrice('abc'));          // NaN

console.log('"5" + 3 =', '5' + 3);
console.log('"5" - 3 =', '5' - 3);
console.log('[] + {} =', [] + {});
console.log('null == undefined:', null == undefined);