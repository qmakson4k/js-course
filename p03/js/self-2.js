// 2. Копия каталога
const product = { name: 'Мышь', price: 790, dimensions: { width: 6 } };

const spreadCopy = { ...product };
const assignCopy = Object.assign({}, product);
const deepCopy = structuredClone(product);

spreadCopy.dimensions.width = 10;
console.log('после {...obj}:       оригинал =', product.dimensions.width);

assignCopy.dimensions.width = 20;
console.log('после Object.assign:  оригинал =', product.dimensions.width);

deepCopy.dimensions.width = 30;
console.log('после structuredClone: оригинал =', product.dimensions.width);

/*
 Оригинал изменился после {...obj} и Object.assign: это поверхностные копии,
 вложенный объект dimensions остался общим (скопировалась ссылка).
 structuredClone копирует вложенные объекты рекурсивно, оригинал не затронут.
*/