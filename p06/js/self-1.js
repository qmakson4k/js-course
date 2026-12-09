// 1. Свои ошибки. Нужен js/errors.js: в index.html подключите его перед этим файлом
// <script src="js/errors.js"></script>

const stock = new Map([[1, 5], [2, 0], [3, 2]]);   // productId -> остаток
const cartItems = [];
const attemptLog = [];

function addToCart(productId, qty) {
    if (!Number.isInteger(qty) || qty < 1) {
        throw new ValidationError('qty', 'Количество должно быть целым и больше нуля');
    }
    if (!stock.has(productId)) {
        throw new TypeError(`Неизвестный товар ${productId}`);   // «чужая» ошибка
    }
    const available = stock.get(productId);
    if (qty > available) throw new OutOfStockError(productId, available);
    cartItems.push({ productId, qty });
}

function tryAdd(productId, qty) {
    try {
        addToCart(productId, qty);
        console.log('добавлено: товар', productId, 'x', qty);
    } catch (e) {
        if (e instanceof ValidationError) {
            console.log('Поле', e.field + ':', e.message);
        } else if (e instanceof OutOfStockError) {
            console.log('Доступно только', e.available, 'шт. товара', e.productId);
        } else {
            throw e;   // неизвестную ошибку пробрасываем дальше
        }
    } finally {
        attemptLog.push({ productId, qty });
    }
}

for (const [id, qty] of [[1, 2], [3, 5], [1, -1], [2, 1], [99, 1]]) {
    try {
        tryAdd(id, qty);
    } catch (e) {
        console.log('проброшена наружу:', e.name, '-', e.message);
    }
}
console.log('корзина:', cartItems);
console.log('лог попыток:', attemptLog.length, attemptLog);