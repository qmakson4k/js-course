// 8. Нормализация сырого прайс-листа
const raw = `
  мышь ;  790 ; Электроника

КОВРИК;450;  аксессуары
кабель usb ; 1 300,50 ;Аксессуары
битая строка без разделителей
ручка ; abc ; канцелярия
   
наушники;2990;ЭЛЕКТРОНИКА
`;

function capitalize(text) {
    const t = text.trim().toLowerCase();
    return t[0].toUpperCase() + t.slice(1);
}

function parsePriceList(text) {
    const result = [];
    for (const line of text.split(/\r?\n/)) {
        if (line.trim() === '') continue;                        // пустая строка
        const parts = line.split(/\s*;\s*/);
        if (parts.length < 3) continue;                          // нет всех полей
        const [name, priceText, category] = parts;
        const price = Number(priceText.replace(/\s/g, '').replace(',', '.'));
        if (name.trim() === '' || priceText.trim() === '' || Number.isNaN(price)) continue;
        result.push({ name: capitalize(name), price, category: capitalize(category) });
    }
    return result;
}

console.log(parsePriceList(raw));