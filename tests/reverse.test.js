import { reverseString } from "../src/reverse.js";

test("reverse a given string", () => {
    expect(reverseString("Yello")).toBe("olleY");
});