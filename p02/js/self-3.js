// 3. Генератор идентификаторов с reset()
function createIdGenerator(prefix) {
    let n = 0;
    const next = () => `${prefix}-${++n}`;
    next.reset = () => { n = 0; };
    return next;
}

const orderId = createIdGenerator('ORD');
const userId = createIdGenerator('USR');

console.log(orderId(), orderId(), orderId());   // ORD-1 ORD-2 ORD-3
console.log(userId(), userId());                // USR-1 USR-2 (не зависит от orderId)

orderId.reset();
console.log(orderId(), userId());               // ORD-1 USR-3