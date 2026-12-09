// 4. diff с поиском удалённых свойств
function diff(objA, objB) {
    const changed = [];
    const added = [];
    const removed = [];
    for (const [key, value] of Object.entries(objB)) {
        if (!Object.hasOwn(objA, key)) added.push(key);
        else if (objA[key] !== value) changed.push(key);
    }
    for (const key of Object.keys(objA)) {
        if (!Object.hasOwn(objB, key)) removed.push(key);
    }
    return { changed, added, removed };
}

const before = { name: 'Мышь', price: 790, color: 'чёрный' };
const after = { name: 'Мышь', price: 690, stock: 3 };
console.log(diff(before, after));
// changed: ['price'], added: ['stock'], removed: ['color']