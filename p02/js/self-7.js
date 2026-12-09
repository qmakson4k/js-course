// 7. IIFE-модуль: в глобальной области остаётся только CartModule
const CartModule = (function () {
    const list = [];
    return {
        add(item) { list.push(item); },
        remove(name) {
            const index = list.findIndex((it) => it.name === name);
            if (index !== -1) list.splice(index, 1);
        },
        total() {
            let sum = 0;
            for (const it of list) sum += it.price;
            return sum;
        },
        items() { return [...list]; },
    };
})();

CartModule.add({ name: 'Клавиатура', price: 1250 });
CartModule.add({ name: 'Мышь', price: 790 });
console.log('сумма:', CartModule.total(), CartModule.items());
console.log('list снаружи:', typeof list);   // undefined

/*
 Защита: переменная list и вспомогательный код скрыты в окружении IIFE.
 Другие скрипты страницы не могут случайно перезаписать их или создать
 переменную с тем же именем, а наружу доступны только методы модуля.
*/