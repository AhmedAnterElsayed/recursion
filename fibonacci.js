// ITERATIVE VERSION
function fi(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];

    const s = [0, 1];

    for (let i = 2; i < n; i++) {
        s.push(s[i - 1] + s[i - 2]);
    }

    return s;
}

// RECURSIVE VERSION
function fr(n) {
    console.log("This was printed recursively");

    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const prev = fr(n - 1);
    prev.push(prev[prev.length - 1] + prev[prev.length - 2]);
    return prev;
}

// TESTS
console.log("Iterative:", fi(12));
console.log("Recursive:", fr(12));