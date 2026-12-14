function calculateAverage(numbers: number[]) {
    return numbers.reduce((a, b) => a + b) / numbers.length;
}

console.log(calculateAverage([]));
