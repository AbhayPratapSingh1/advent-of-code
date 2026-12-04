const GIVEN1 = "rgbrgbrgbr\n?rv\no??v???y\n??bg?v??\n??b?????\n???";

const PUZZLE_INPUT = Deno.readTextFileSync("./input.txt");

const SAMPLES = {
    GIVEN1, // 5
    PUZZLE_INPUT,
};

const input = SAMPLES.PUZZLE_INPUT;

const parse = (input) => {
    return input.split("\n");
};

const isRepeatSub = (_pattern, str) => {
    let pattern = _pattern;
    const ln = pattern.length;
    for (let i = 0; i < str.length; i++) {
        // if same continue
        if (pattern[i % ln] !== "?" && pattern[i % ln] === str[i]) {
            continue;
        }
        if (str[i] === "?") {
            continue;
        }
        // if pattern has ? update and continue
        if (pattern[i % ln] === "?") {
            pattern = pattern.slice(0, i % ln) + str[i] +
                pattern.slice(i % ln + 1); // update the pattern
            continue;
        }
        
        // pattern doesn't match
        return false;
    }

    return true;
};

const findRepeat = (_bar) => {
    const bar = _bar;
    let match = bar[0];
    for (let i = 1; i < bar.length; i++) {
        if (isRepeatSub(match, bar)) {
            return match.length;
        }
        match = match + bar[i];
    }
    return match.length;
};

const parseOneBar = (bar) => {
    return findRepeat(bar)
};

const main = (bars) => {
    const r = bars.map((e) => parseOneBar(e)).reduce((a, s) => a + s, 0);
    console.log(r);
};

const parts = parse(input);
main(parts);
