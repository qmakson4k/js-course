// 2. Hoisting на практике (try/catch нужен, чтобы увидеть все три результата)

// 1) Function Declaration: работает, объявление поднимается целиком
console.log('declaration:', byDeclaration(2));
function byDeclaration(x) { return x * 2; }

// 2) Function Expression через var: var = undefined до присваивания -> TypeError
try {
    console.log('var:', byVar(2));
} catch (e) {
    console.log('var:', e.name + ': ' + e.message);
}
var byVar = function (x) { return x * 2; };

// 3) Стрелочная функция через let: мёртвая зона -> ReferenceError
try {
    console.log('let:', byLet(2));
} catch (e) {
    console.log('let:', e.name + ': ' + e.message);
}
let byLet = (x) => x * 2;

/*
 Итог:
 1) declaration: 4. Объявление создаётся на первом этапе вместе с телом.
 2) var: TypeError, byVar is not a function. Имя создано со значением undefined,
    функция присваивается только при выполнении строки.
 3) let: ReferenceError, Cannot access 'byLet' before initialization.
    Имя в временной мёртвой зоне до строки объявления.
*/