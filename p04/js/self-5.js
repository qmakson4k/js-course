// 5. CartView: многострочный render и методы только через setState
class CartView {
    state = { items: [], promo: null };

    setState(patch) {
        this.state = { ...this.state, ...patch };
        console.log(this.render());
    }

    addItem(item) {
        this.setState({ items: [...this.state.items, item] });
    }

    removeItem(name) {
        this.setState({ items: this.state.items.filter((i) => i.name !== name) });
    }

    applyPromo(code) {
        this.setState({ promo: code });
    }

    render() {
        const { items, promo } = this.state;
        if (items.length === 0) return 'Корзина пуста';
        const lines = items.map((i) => `${i.name} x ${i.qty} = ${i.price * i.qty} ₽`);
        const total = items.reduce((s, i) => s + i.price * i.qty, 0);
        const final = promo ? Math.round(total * 0.9) : total;
        lines.push(`Итого: ${final} ₽${promo ? ' (промокод ' + promo + ')' : ''}`);
        return lines.join('\n');
    }
}

const view = new CartView();
view.addItem({ name: 'Мышь', price: 790, qty: 2 });
const stateBefore = view.state;

view.addItem({ name: 'Коврик', price: 450, qty: 1 });
view.applyPromo('SALE10');
view.removeItem('Мышь');

// проверка: ни один метод не менял старое состояние напрямую
console.log('старое состояние не изменилось:', stateBefore.items.length === 1);
console.log('это разные объекты:', stateBefore !== view.state);