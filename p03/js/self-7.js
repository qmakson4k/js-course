// 7. Деструктуризация и ?.
function renderLine({ name, price, dimensions: { width = 0 } = {} }) {
    return `${name}: ${price} ₽, ширина ${width} см`;
}

console.log(renderLine({ name: 'Клавиатура', price: 1250, dimensions: { width: 44 } }));
console.log(renderLine({ name: 'Кабель', price: 300 }));

const product = { name: 'Мышь', price: 790 };   // поставщика нет
const email = product?.supplier?.contact?.email ?? 'почта поставщика не указана';
console.log(email);