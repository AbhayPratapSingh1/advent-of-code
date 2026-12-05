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

const permutations = (vals, count, ) => {
    if (count === 1) {
        return vals.map((e) => [e]);
    }
    const combos = [];
    for (const v of vals) {
        const p = permutations(vals, count - 1);

        const pV = p.map((e) => [[v, ...e], [...e]]).flat();
        combos.push(...pV);
    }

    return combos;
};

const p = (vals) => {
    const r = [];
    for (let i = 0; i < vals.length; i++) {
        const v1 = vals[i];
        for (let j = 0; j < vals.length; j++) {
            const v2 = vals[j];
            for (let k = 0; k < vals.length; k++) {
                const v3 = vals[k];
                r.push([v1, v2, v3]);
            }
            r.push([v1, v2]);
        }
        r.push([v1]);
    }
    return r;
};

const run = (combos, inst) => {
    let v = "0";
    for (const c of combos) {
        const toExec = inst[c];
        v = toExec(v);
    }
    return v;
};

const fn = (inst) => {
    const key = order;
    const combos = permutations(key, 3);

    const runs = [];
    for (const p of combos) {
        const r = run(p, inst);
        runs.push(r);
    }
    return runs;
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
