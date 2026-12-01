// CAN BE OPTIMISED => FILTER OUT BY DUPLICATE LED STATUS;
// WILL DO FOR THE PART 2;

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
const parseLed = (leds) => {
    return leds.slice(1, leds.length - 1).split("").map((i) =>
        i === "#" ? false : true
    );
};

const parseData = (rawData) => {
    return rawData.split("\n").map((row) => row.split(" ")).map((items) => {
        const indicatorSet = {};
        indicatorSet.ledStatus = parseLed(items[0]);
        indicatorSet.extraData = items.at(-1);
        indicatorSet.actions = items.slice(1, items.length - 1).map(
            parseInstructions,
        );
        return indicatorSet;
    });
};

const validateStatus = (leds) => leds.every((e) => e);

const setLed = (leds, action) =>
    leds.map((status, i) => action.includes(i) ? !status : status);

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

const configureIndicatorSetStepCount = (set) => {
    const { ledStatus: leds, actions } = set;

    let data = { branches: [leds], status: false };

    let i = 0;
    while (!(data.status)) {
        i++;
        data = runNextBranch(data.branches, actions);
    }
    return i;
};

const part1 = (indicatorData) => {
    let total = 0;
    for (const set of indicatorData) {
        const steps = configureIndicatorSetStepCount(set);
        // console.log({ set, steps });
        total += steps;
    }
    return total;
};

const indicatorData = parseData(rawData);
const total = part1(indicatorData);
console.log({ total });
