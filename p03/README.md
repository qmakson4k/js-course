# Практическая работа 3. Объекты

## Самостоятельное 1
При вызове `detached()` слева от скобок нет объекта, поэтому в строгом режиме `this === undefined` и чтение `this.name` даёт TypeError. Метод «потерял» объект. Исправление: `product.describe.bind(product)`, `this` навсегда привязан к `product`.

## Самостоятельное 2
Оригинал изменился после `{...obj}` и `Object.assign`: это поверхностные копии, вложенный объект `dimensions` остался общим, скопировалась только ссылка. После `structuredClone` оригинал не изменился, так как вложенные объекты копируются рекурсивно.

## Самостоятельное 5. Цепочка прототипов

```
keyboard (name, price, weight)
   ↓ [[Prototype]]
PhysicalProduct.prototype (constructor, shippingCost)
   ↓
Product.prototype (constructor, withDiscount)
   ↓
Object.prototype (toString, hasOwnProperty, ...)
   ↓
null
```

`keyboard.withDiscount` найден в `Product.prototype` через два звена, `keyboard.shippingCost` в `PhysicalProduct.prototype`.
