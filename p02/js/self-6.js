// 6. Поиск пути в дереве категорий
const catalog = {
    name: 'Каталог',
    children: [
        { name: 'Компьютеры', children: [
            { name: 'Клавиатуры', children: [] },
            { name: 'Мыши', children: [] },
        ]},
        { name: 'Кабели', children: [] },
    ],
};

function findPath(node, name, parents = []) {
    const path = [...parents, node.name];
    if (node.name === name) return path.join(' / ');
    for (const child of node.children) {
        const found = findPath(child, name, path);
        if (found !== null) return found;
    }
    return null;
}

console.log(findPath(catalog, 'Мыши'));        // Каталог / Компьютеры / Мыши
console.log(findPath(catalog, 'Кабели'));      // Каталог / Кабели
console.log(findPath(catalog, 'Мониторы'));    // null