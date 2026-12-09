// 6. Валидация регулярными выражениями
const validators = {
    'артикул': {
        re: /^[A-Z]{2}-\d{5}$/,
        valid: ['AB-12345', 'XY-00001', 'QQ-99999'],
        invalid: ['ab-12345', 'AB-1234', 'AB12345'],
    },
    'телефон': {
        re: /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/,
        valid: ['+7 (999) 123-45-67', '+7 (495) 000-00-00', '+7 (900) 111-22-33'],
        invalid: ['89991234567', '+7 (99) 123-45-67', '+7 999 123-45-67'],
    },
    'email': {
        re: /^[\w.+-]+@[\w-]+(\.[\w-]+)+$/,
        valid: ['ivan@mail.ru', 'a.b+c@sub.example.com', 'x_y@ya.ru'],
        invalid: ['user@', '@mail.ru', 'user mail@ru.com'],
    },
};

for (const [title, { re, valid, invalid }] of Object.entries(validators)) {
    console.log('---', title);
    for (const s of valid) console.log(s.padEnd(24), re.test(s), '(ожидали true)');
    for (const s of invalid) console.log(s.padEnd(24), re.test(s), '(ожидали false)');
}