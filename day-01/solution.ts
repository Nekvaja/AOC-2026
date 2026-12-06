import { readFileSync } from "node:fs";

const input = readFileSync("./day-01/input.txt", "utf-8")

const values = (input.split("\n")).filter((value) => value !== "");

const ids = values.map((value) => {
    return Number(value)
})



const frequency : Record<number, number> = {
};

for (const id of ids) {
    if (frequency[id] === undefined) {
        frequency[id] = 1
    } else frequency[id]++
};

const frequencyFromMax = Object.entries(frequency).sort((a, b) => b[1] - a[1]);

const [first, second, third] = frequencyFromMax

const result = () => {
    if (!first || !second || !third) {
        throw new Error("Not enaugh ids") }
        return Number(first[0]) * Number(second[0]) * Number(third[0])
        
};

console.log(result())