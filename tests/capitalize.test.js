import capitalizeFirstLetter from "../src/capitalize.js";

test("capitalize first letter of given string", () => {
    expect(capitalizeFirstLetter("nigga")).toBe("Nigga");
});
