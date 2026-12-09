// 7. highlight с экранированием HTML и parsePrice с именованными группами
function escapeHtml(text) {
    return String(text)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;');
}

function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlight(text, query) {
    const safeText = escapeHtml(text);                  // сначала экранируем HTML
    if (!query) return safeText;
    const re = new RegExp(escapeRegExp(escapeHtml(query)), 'gi');
    return safeText.replace(re, (found) => `<mark>${found}</mark>`);
}

console.log(highlight('Мышь <b>XXL</b> и коврик', 'мыш'));
console.log(highlight('Цена 1.5 тыс. и 105 руб.', '1.5'));

function parsePrice(text) {
    const found = text.match(/от\s+(?<from>[\d\s]+?)\s+до\s+(?<to>[\d\s]+?)\s*₽/);
    if (!found) return null;
    const toNumber = (s) => Number(s.replace(/\s/g, ''));
    return [toNumber(found.groups.from), toNumber(found.groups.to)];
}

console.log(parsePrice('от 1 250 до 3 000 ₽'));   // [1250, 3000]
console.log(parsePrice('цена договорная'));        // null