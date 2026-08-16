import caesarCipher from "../src/cipher.js";

test("Shifting By 3", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});