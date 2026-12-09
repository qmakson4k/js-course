// 2. Стек вызовов на глубине четырёх функций и обёртка safe
function d4() { return undefinedFunction(); }
function d3() { return d4(); }
function d2() { return d3(); }
function d1() { return d2(); }

try {
    d1();
} catch (error) {
    const lines = error.stack.replace(/https?:\/\/[^/]+\//g, '').split('\n');
    for (const line of lines) console.log(line);
    console.log('место ошибки:', lines[1].trim());   // первая строка после сообщения
}

function safe(fn) {
    try {
        return { ok: true, value: fn(), error: null };
    } catch (error) {
        return { ok: false, value: null, error };
    }
}

console.log(safe(() => JSON.parse('[1, 2]')));
const result = safe(d1);
console.log(result.ok, result.error.name);