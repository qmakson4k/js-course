// 4. Первый рендер с экранированием (страница self.html; в ней замените src на js/self-4.js)
function escapeHtml(text) {
    return String(text)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;');
}

function html(strings, ...values) {
    return strings.reduce((out, str, i) => out + str + (i < values.length ? escapeHtml(values[i]) : ''), '');
}

function renderCard(product) {
    return html`
        <div class="card">
            <h3>${product.name}</h3>
            <span class="price">${product.price} ₽</span>
            <div>${product.category}</div>
        </div>`;
}

function renderList(items) {
    return items.map(renderCard).join('');
}

document.getElementById('catalog').innerHTML = renderList(products);