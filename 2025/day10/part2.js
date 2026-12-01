const SAMPLE = {
    "SAMPLE_1": "sample1.txt",
    "INPUT": "input.txt",
};

const rawData = Deno.readTextFileSync(SAMPLE.INPUT);

const parseInstructions = (instructions) => {
    return instructions.slice(1, instructions.length - 1).split(",").map((n) =>
        Number(n)
    );
};

const parseLed = (extraData) => {
    return extraData.map((e) => -e);
};

const parseData = (rawData) => {
    return rawData.split("\n").map((row) => row.split(" ")).map((items) => {
        const indicatorSet = {};
        indicatorSet.extraData = parsePushCount(items.at(-1));
        indicatorSet.stat = parseLed(indicatorSet.extraData);
        indicatorSet.actions = items.slice(1, items.length - 1).map(
            parseInstructions,
        );
        return indicatorSet;
    });
};

const parsePushCount = (rawData) => {
    return rawData.slice(1, rawData.length - 1).split(",").map((i) =>
        Number(i)
    );
};

const validateStatus = (leds) => leds.every((e) => e === 0);

const updatePushCount = (stat, score) => stat.map((c, i) => c + score[i]);

const troversAllComponents_withoutStack = (set) => {
    const allSets = [];
    const baseSet = [set];

    while (baseSet.length != 0) {
        const set = baseSet[0];
        
        if (set.length === 2) {
            return [[set[0]], [set[1]], set];
        }
        for (const item of set) {
            const left = set.filter((e) => e !== item);
            const setsOfLeft = troversAllComponents(left);
            newSets.push([item], ...setsOfLeft.map((e) => [item, ...e]));
        }
    }
    
    while (true) {
        const newSets = [];
        if (set.length === 2) {
            return [[set[0]], [set[1]], set];
        }
        for (const item of set) {
            const left = set.filter((e) => e !== item);
            const setsOfLeft = troversAllComponents(left);
            newSets.push([item], ...setsOfLeft.map((e) => [item, ...e]));
        }
        return newSets;
    }
};

const troversAllComponents = (set) => {
    const newSets = [];
    if (set.length === 2) {
        return [[set[0]], [set[1]], set];
    }
    for (const item of set) {
        const left = set.filter((e) => e !== item);
        const setsOfLeft = troversAllComponents(left);
        newSets.push([item], ...setsOfLeft.map((e) => [item, ...e]));
    }
    return newSets;
};

const getCombos = (stat, ledCounts = 0) => {
    const combos = [];
    console.log({ stat });

    // Array.from({ length: ledCounts }, () => 0);
    for (let i = 0; i < stat.length; i++) {
    }
    return combos;
};

const getSteps = ({ stat, actions }) => {
    // console.log({stat, actions})
    // const combos = getCombos(actions, stat.length);
    // console.log(combos.length);
    console.log(stat.length);
    return 0;
};

const part2 = (indicatorData) => {
    let count = 0;
    for (const set of indicatorData) {
        const steps = getSteps(set);
        count += steps;
    }
    return count;
};

const indicatorData = parseData(rawData);

console.log({ indicatorData });
const total = part2(indicatorData);
console.log({ total });
