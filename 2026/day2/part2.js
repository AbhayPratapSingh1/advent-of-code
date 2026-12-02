const SET = [..."roygbv"];

const PUZZLE_INPUT = Deno.readTextFileSync("./input.txt");

const SAMPLES = {
    GIVEN1: "groovyyoyo", // 55
    GIVEN2: "vrvbvg", // 33 // 6 r 5 v 6 v 6 v 5 b 5 g
    GIVEN3: "roygbvroygbvroygbv", // 103
    PUZZLE_INPUT,
};

const input = SAMPLES.PUZZLE_INPUT;

const getFreq = (input) => {
    const countObj = {};
    for (const char of input) {
        countObj[char] = countObj[char] ? countObj[char] + 1 : 1;
    }
    return countObj;
};

const main = (input) => {
    const freq = getFreq(input);

    let d = 0;
    freq.r = freq.r ? freq.r + 1 : 1;

    for (const c of SET) {
        const cCount = freq[c];
        if (cCount && cCount !== 0) {
            const jump = (cCount - 1) * 6;
            d += jump;
        }
    }

    let last = "r";

    for (const el of [..."rvbgyo"]) {
        const cCount = freq[el];
        if (cCount && cCount > 0) {
            const jump = (SET.indexOf(el) + 6 - SET.indexOf(last)) % 6;
            last = el;
            d += jump;
        }
    }

    console.log("Jumps :",d);
    return d;
};

main(input);
