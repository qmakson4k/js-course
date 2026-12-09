// 2. Мутация или нет: каждая строка подтверждена кодом
const cases = [
    ['push',     (a) => a.push(4)],
    ['sort',     (a) => a.sort((x, y) => x - y)],
    ['splice',   (a) => a.splice(0, 1)],
    ['map',      (a) => a.map((x) => x * 2)],
    ['filter',   (a) => a.filter((x) => x > 1)],
    ['slice',    (a) => a.slice(0, 2)],
    ['concat',   (a) => a.concat([4])],
    ['toSorted', (a) => a.toSorted((x, y) => x - y)],
];

for (const [name, fn] of cases) {
    const arr = [3, 1, 2];
    const before = JSON.stringify(arr);
    fn(arr);
    const changed = JSON.stringify(arr) !== before;
    console.log(name.padEnd(9), 'изменяет исходный массив:', changed ? 'да' : 'нет');
}