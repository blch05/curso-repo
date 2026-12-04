let total: number = 0;
const n: number = 18;

for (let i: number = 1; i <= n; i++) {
    if (i % 2 === 0) {
        total = total + i;
    }
}

console.log(`Suma total: ${total}`);