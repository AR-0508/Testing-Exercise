import calculator from "../src/calculator.js";

test("Adding two Numbers", () => {
    expect(calculator.add(2, 5)).toBe(7);
});

test("Subtracting two Numbers", () => {
    expect(calculator.subtract(2, 5)).toBe(-3);
});

test("Multplying two Numbers", () => {
    expect(calculator.multiply(2, 5)).toBe(10);
});

test("Dividing two Numbers", () => {
    expect(calculator.division(5, 2)).toBe(2.5);
});

test("Dividing by 0", () => {
    expect(calculator.division(2, 0)).toBe("Cannot divide by 0");
});