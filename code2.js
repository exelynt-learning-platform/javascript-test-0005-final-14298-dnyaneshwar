let n = 5;

for (let i = 0; i < n; i++) {
    let row = "";

    for (let s = 0; s < i; s++) {
        row += " ";
    }

    let count = n - i;

    for (let j = 0; j < count; j++) {
        if (j === 0 || j === count - 1) {
            row += "1 ";
        } else if (j <= Math.floor((count - 1) / 2)) {
            row += (count - 1) + " ";
        } else {
            row += (count - 1) + " ";
        }
    }

    console.log(row.trim());
}