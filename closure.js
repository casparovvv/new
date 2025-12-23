function counter() {
    let count = 0;
    return function () {
        count++;
        return count;
    }
}

const add = counter();
console.log(add());
console.log(add());

//param, class, method, property