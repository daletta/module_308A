/* function countUp(n) {
    if (n === 0) return "Done!";
    return countUp(n + 1);
}

try {
    console.log(countUp(1));
} catch (e) {
    console.log("X Stack overflow!", e.message);
} */

function trampoline(fn) {
    let result = fn();
    while (typeof result === "function") {
        result = result();
    }
    return result;
}

function countUpSafe(n) {
    if (n === 50000) return "Done!";
    console.log(n);
    return () => countUpSafe(n + 1);
}

const result = trampoline(() => countUpSafe(0));
console.log("No stack overflow!", result);
