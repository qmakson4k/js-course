// 5. Корзина на Map и теги в Set
const cart = new Map();   // productId -> qty

function add(productId, qty = 1) {
    cart.set(productId, (cart.get(productId) ?? 0) + qty);
}
function remove(productId) {
    cart.delete(productId);
}

add(101);
add(205, 2);
add(101, 3);
console.log(cart, 'позиций:', cart.size);
remove(205);
console.log('после удаления:', cart);

const products = [
    { id: 101, tags: ['usb', 'rgb'] },
    { id: 205, tags: ['usb', 'wireless'] },
    { id: 300, tags: ['rgb', 'bluetooth'] },
];
const uniqueTags = new Set();
for (const p of products) for (const t of p.tags) uniqueTags.add(t);
console.log('уникальные теги:', [...uniqueTags]);