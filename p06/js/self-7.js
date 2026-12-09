// 7. Реактивное состояние магазина на Proxy
function render() {
    const app = document.getElementById('app');
    const { items } = state;
    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    app.innerHTML = `<h2>Корзина</h2><p>Товаров: ${items.length}, сумма: ${total} ₽</p>`;
    console.log('render: товаров', items.length, 'сумма', total);
}

function reactive(initial, onChange) {
    return new Proxy(initial, {
        set(target, key, value) {
            target[key] = value;
            onChange();
            return true;
        },
    });
}

const state = reactive({ items: [] }, () => render());
render();

state.items = [...state.items, { name: 'Мышь', price: 790, qty: 2 }];
state.items = [...state.items, { name: 'Коврик', price: 350, qty: 1 }];

// push меняет массив внутри, а ловушка set у state не срабатывает
state.items.push({ name: 'Кабель', price: 200, qty: 1 });
console.log('после push render не вызывался, в массиве', state.items.length, 'товара');

// исправление: заменить массив новым
state.items = [...state.items];