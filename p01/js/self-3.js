// 3. Права доступа
const READ = 1, WRITE = 2, DELETE = 4, ADMIN = 8;

function describe(perms) {
    const names = [];
    if ((perms & READ) === READ) names.push('чтение');
    if ((perms & WRITE) === WRITE) names.push('запись');
    if ((perms & DELETE) === DELETE) names.push('удаление');
    if ((perms & ADMIN) === ADMIN) names.push('администрирование');
    const text = names.length > 0 ? names.join(', ') : 'нет прав';
    console.log(perms, '->', text);
    return text;
}

describe(READ | DELETE);                 // чтение, удаление
describe(READ | WRITE | DELETE | ADMIN); // все права
describe(0);                             // нет прав