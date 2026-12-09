// 5. Условия в шаблоне: бейдж «Нет в наличии» и старая цена (страница self.html)
function escapeHtml(text) {
    return String(text)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;');
}

function renderCard(product) {
    const name = escapeHtml(product.name);
    const price = escapeHtml(product.price);
    const oldPrice = escapeHtml(product.oldPrice);
    return `
        <div class="card">
            <h3>${name}</h3>
            <span class="price">${price} ₽</span>
            ${product.oldPrice ? `<span class="old">${oldPrice} ₽</span>` : ''}
            ${product.stock === 0 ? '<div class="badge">Нет в наличии</div>' : ''}
        </div>`;
}

function renderList(items) {
    return items.map(renderCard).join('');
}

document.getElementById('catalog').innerHTML = renderList(products);