// 3. Даты заказа
function addBusinessDays(date, count) {
    const result = new Date(date);
    while (count > 0) {
        result.setDate(result.getDate() + 1);
        const day = result.getDay();
        if (day !== 0 && day !== 6) count--;
    }
    return result;
}

function formatDate(date) {
    const dd = String(date.getDate()).padStart(2, '0');
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    return `${dd}.${mm}.${date.getFullYear()}`;
}

const orderDate = new Date(2026, 8, 4);   // 4 сентября 2026, пятница
const delivery = addBusinessDays(orderDate, 3);
console.log('заказ:', formatDate(orderDate));
console.log('доставка через 3 рабочих дня:', formatDate(delivery));

const lastDayOfMonth = new Date(orderDate.getFullYear(), orderDate.getMonth() + 1, 0).getDate();
console.log('дней до конца месяца:', lastDayOfMonth - orderDate.getDate());