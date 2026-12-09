// 3. Cart с приватным состоянием и лимитом
class Cart {
    static MAX_ITEMS = 5;
    #items = [];

    #findIndex(name) {
        return this.#items.findIndex((i) => i.name === name);
    }

    add(name, price, qty = 1) {
        const index = this.#findIndex(name);
        if (index >= 0) {
            this.#items[index].qty += qty;
            return;
        }
        if (this.#items.length >= Cart.MAX_ITEMS) {
            throw new RangeError(`Лимит позиций в корзине: ${Cart.MAX_ITEMS}`);
        }
        this.#items.push({ name, price, qty });
    }

    remove(name) {
        const index = this.#findIndex(name);
        if (index >= 0) this.#items.splice(index, 1);
    }

    changeQty(name, qty) {
        const index = this.#findIndex(name);
        if (index < 0) return;
        if (!Number.isInteger(qty) || qty < 1) {
            throw new RangeError(`Недопустимое количество: ${qty}`);
        }
        this.#items[index].qty = qty;
    }

    get total() {
        return this.#items.reduce((sum, i) => sum + i.price * i.qty, 0);
    }

    get count() {
        return this.#items.length;
    }
}

const cart = new Cart();
cart.add('Клавиатура', 1250);
cart.add('Мышь', 790, 2);
cart.changeQty('Мышь', 3);
console.log('позиций:', cart.count, 'сумма:', cart.total);   // 2, 3620

cart.remove('Клавиатура');
console.log('после удаления:', cart.count, cart.total);

try {
    for (let i = 1; i <= 6; i++) cart.add('Товар ' + i, 100);
} catch (e) {
    console.log(e.name + ': ' + e.message);
}
console.log('позиций в корзине:', cart.count);