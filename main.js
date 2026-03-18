function task7(arr) {
    return arr.filter(name => name.length <= 5);
}

function task8(arr) {
    return arr.map(num => {
        if (num % 3 === 0 && num % 5 === 0) {
            return 0;
        }
        return num ** 3;
    });
}

function task9(arr) {
    return arr.map(word => word.length);
}

function task10(arr) {
    return arr.map(num => `<div>${num}</div>`);
}

function task11(arr) {
    return arr.filter(word => word.length % 2 === 0);
}

console.log(task7(['Евдоким','Ivan', 'Игнат', 'Denis ']));
console.log(task8([7, 8, 15, 30, 2]));
console.log(task9(['Термос', 'Ураган', 'Земля', 'Комбо', 'Корень']));
console.log(task10([1, 2, 3, 4, 5]));
console.log(task11(['ab', 'abc', 'abcd']));