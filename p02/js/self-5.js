// 5. По значению или по ссылке
function increaseNumber(n) {
    n = n + 1;
    return n;
}

function increaseQty(item) {
    item.qty = item.qty + 1;
}

let qty = 1;
increaseNumber(qty);
console.log('число после increaseNumber:', qty);      // 1, не изменилось

const line = { name: 'Мышь', qty: 1 };
increaseQty(line);
console.log('объект после increaseQty:', line);       // qty: 2, изменился

// версия, возвращающая новый объект
const increaseQtyNew = (item) => ({ ...item, qty: item.qty + 1 });

const original = { name: 'Клавиатура', qty: 1 };
const updated = increaseQtyNew(original);
console.log('original:', original, 'updated:', updated);
console.log('один объект?', original === updated);   // false