// 4. Статус заказа тремя способами (код 0..4)

// Вариант 1: switch
function statusSwitch(code) {
    switch (code) {
        case 0: return 'Новый';
        case 1: return 'Оплачен';
        case 2: return 'Собран';
        case 3: return 'Отправлен';
        case 4: return 'Доставлен';
        default: return 'Неизвестный статус';
    }
}

// Вариант 2: цепочка тернарных операторов
const statusTernary = (code) =>
    code === 0 ? 'Новый' :
    code === 1 ? 'Оплачен' :
    code === 2 ? 'Собран' :
    code === 3 ? 'Отправлен' :
    code === 4 ? 'Доставлен' : 'Неизвестный статус';

// Вариант 3: объект-словарь и ??
const STATUSES = { 0: 'Новый', 1: 'Оплачен', 2: 'Собран', 3: 'Отправлен', 4: 'Доставлен' };
const statusDict = (code) => STATUSES[code] ?? 'Неизвестный статус';

for (const code of [0, 3, 4, 7]) {
    console.log(code, '|', statusSwitch(code), '|', statusTernary(code), '|', statusDict(code));
}

