// 1. Конвейер каталога (нужен js/data.js: подключите его в index.html перед этим скриптом)
// <script src="js/data.js"></script>

const expensiveElectronics = products
    .filter((p) => p.category === 'Электроника' && p.price > 1000)
    .toSorted((a, b) => b.price - a.price)
    .map((p) => p.name);
console.log('электроника дороже 1000:', expensiveElectronics);

const stockValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
console.log('стоимость склада:', stockValue);

const byCategory = products.reduce((groups, p) => {
    groups[p.category] = groups[p.category] || [];
    groups[p.category].push(p.name);
    return groups;
}, {});
console.log(byCategory);