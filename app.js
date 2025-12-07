let multiplesOfFive = "";

for (let i = 5; i <= 100; i += 5) {
    multiplesOfFive += i;
    if (i < 100) {
        multiplesOfFive += ", ";
    }
}

console.log(multiplesOfFive);
[cite_start]