const GIVEN_1 = "[9] [*9] [/2] [1->9] [oct] [bksp]";

const PUZZLE_INPUT = Deno.readTextFileSync("./input.txt");

const SAMPLES = {
    GIVEN_1,
    PUZZLE_INPUT,
};

const input = SAMPLES.PUZZLE_INPUT;

const toOct = (num) => {
    return num.toString(8);
};

const parse = (rawData) => {
    const inst = {};
    const d = rawData.split(" ").map((e) => e.slice(1, e.length - 1));
    for (const part of d) {
        if (part === "oct") {
            inst[part] = (pre) => {
                return toOct(Number(pre));
            };
        } else if (part === "bksp") {
            inst[part] = (pre) => {
                if (pre.length === 1) {
                    return pre;
                }
                return pre.slice(0, pre.length - 1);
            };
        } else if (part[0] === "*") {
            inst[part] = (pre) => {
                const val = Number(part.slice(1));
                return (Number(pre) * val).toString();
            };
        } else if (part[0] === "/") {
            inst[part] = (pre) => {
                const val = Number(part.slice(1));
                return Math.floor(Number(pre) / val).toString();
            };
        } else if (part.includes("->")) {
            inst[part] = (pre) => {
                const [a, b] = part.split("->");
                let l = "";
                for (const c of pre) {
                    if (c === a) {
                        l += b;
                    } else {
                        l += c;
                    }
                }
                return l;
            };
        } else {
            inst[part] = (pre) => {
                return pre + part;
            };
        }
    }
    return inst;
};

const order = input.split(" ").map((e) => e.slice(1, e.length - 1));

const res = [];

const run = (combos, inst) => {
    let v = "0";
    for (const c of combos) {
        const toExec = inst[c];
        v = toExec(v);
    }
    return v;
};
    

const sm = (vals, prev, inst) => {

    for (const v of vals) {
        const newVal = inst[v](prev);
        if (res.includes(newVal)) {
            continue;
        }
        if (Number(newVal) < 10000) {
            res.push(newVal);
            sm(vals, newVal, inst);
        }
    }
};

const fn = (inst) => {
    const key = order;
    sm(key, "0", inst);
    return res;
};

const main = (input) => {
    const runs = fn(input);
    const result = [];
    runs.map((e) => Number(e)).forEach((e) => {
        if (!result.includes(e)) {
            result.push(e);
        }
    });

    console.log(result.reduce((a, s) => a + s));
    return result;
};

const data = parse(input);
main(data);
