'use strict';
// 8. Заморозка состояния магазина
function deepFreeze(obj) {
    for (const value of Object.values(obj)) {
        if (typeof value === 'object' && value !== null) deepFreeze(value);
    }
    return Object.freeze(obj);
}

function addToCart(state, item) {
    return deepFreeze({ ...state, cart: [...state.cart, item] });
}

const state1 = deepFreeze({ cart: [], filters: {} });
const state2 = addToCart(state1, { name: 'Мышь', qty: 1 });

console.log('state1:', state1);
console.log('state2:', state2);
console.log('state1 === state2:', state1 === state2);
console.log('filters общие:', state1.filters === state2.filters);

try {
    state2.cart.push({ name: 'Взлом', qty: 1 });
} catch (e) {
    console.log('прямое изменение запрещено:', e.name);
}