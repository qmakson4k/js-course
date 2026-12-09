// 4. Валидация через сеттер и обработка ошибки
class CartLine {
    #qty = 1;

    constructor(name, price, qty) {
        this.name = name;
        this.price = price;
        this.qty = qty;
    }

    get qty() { return this.#qty; }

    set qty(value) {
        if (!Number.isInteger(value) || value < 1) {
            throw new RangeError(`Недопустимое количество: ${value}`);
        }
        this.#qty = value;
    }
}

function addLine(lines, name, price, qty) {
    try {
        lines.push(new CartLine(name, price, qty));
        return true;
    } catch (error) {
        console.log('не добавлено:', name, '-', error.message);
        return false;
    }
}

const lines = [];
addLine(lines, 'Мышь', 790, 2);
addLine(lines, 'Коврик', 450, 0);       // ошибка, программа продолжает работу
addLine(lines, 'Кабель', 300, -1);      // ошибка
addLine(lines, 'Клавиатура', 1250, 1);
console.log('в корзине строк:', lines.length);   // 2