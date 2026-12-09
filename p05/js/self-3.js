// 3. ProductList extends Array
class ProductList extends Array {
    byCategory(name) {
        return this.filter((p) => p.category === name);
    }

    totalPrice() {
        return this.reduce((sum, p) => sum + p.price, 0);
    }

    cheapest() {
        return this.reduce((min, p) => (min === null || p.price < min.price ? p : min), null);
    }
}

const catalog = ProductList.from([
    { name: 'Мышь', category: 'Электроника', price: 790 },
    { name: 'Ручка', category: 'Канцелярия', price: 60 },
    { name: 'Монитор', category: 'Электроника', price: 15990 },
    { name: 'Блокнот', category: 'Канцелярия', price: 150 },
]);

const stationery = catalog.byCategory('Канцелярия');
console.log('канцелярия:', stationery.length, 'шт., сумма', stationery.totalPrice());
console.log('самый дешёвый:', catalog.cheapest().name);
console.log('filter вернул ProductList?', catalog.filter((p) => p.price > 100) instanceof ProductList);