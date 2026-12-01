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
// FALSE AND TRUE ARE REVERSE IN REPRESENTATION OF LEDS.
const parseLed = (extraData) => {
    return extraData.map((e) => -e);
};

const parseData = (rawData) => {
    return rawData.split("\n").map((row) => row.split(" ")).map((items) => {
        const indicatorSet = {};
        indicatorSet.extraData = parsePushCount(items.at(-1));
        // indicatorSet.ledStatus = parseLed(indicatorSet.extraData);
        indicatorSet.ledStatus = parseLed(indicatorSet.extraData);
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

const setLed = (leds, action) =>
    leds.map((status, i) => action.includes(i) ? status + 1 : status);

const runNextBranch = (branches, actions) => {
    const nextLevelBranches = [];
    for (const action of actions) {
        for (const branch of branches) {
            const newLed = setLed(branch, action);
            nextLevelBranches.push(newLed);
            if (validateStatus(newLed)) {
                return { status: true };
            }
        }
    }
    return { status: false, branches: nextLevelBranches };
};

const isIncludedAfter = (arr, set, after) => {
    // for (const ar of set ){
    for (let i = after + 1; i < set.length; i++) {
        const ar = set[i];
        if (ar.length === arr.length && ar.every((_, i) => arr[i] === ar[i])) {
            return true;
        }
    }
    return false;
};

const configureIndicatorSetStepCount = (set) => {
    const { ledStatus: leds, actions } = set;

    let data = { branches: [leds], status: false };

    let i = 0;
    console.log(data.branches.length);
    while (!(data.status)) {
        i++;
        console.log(i);
        if (i % 10 === 0) {
            console.log(data.branches.length);
        }
        data.branches = data.branches.filter((branch, i) =>
            !isIncludedAfter(branch, data.branches, i) &&
            branch.every((i) => i < 0)
        );
        data = runNextBranch(data.branches, actions);

        // console.log({ data: data.branches });
    }
    return i;
};

const part2 = (indicatorData) => {
    let total = 0;
    for (const set of indicatorData) {
        const steps = configureIndicatorSetStepCount(set);
        total += steps;
    }
    return total;
};

const indicatorData = parseData(rawData);
const total = part2(indicatorData);
// console.log({ indicatorData });
console.log({ total });
