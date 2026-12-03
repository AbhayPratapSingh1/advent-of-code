const GIVEN1 = "#.#.#\n.....\n#.#.#\n.....\n#.#.#";
const GIVEN2 = "#####\n#####\n#####\n#####\n#####";

const PUZZLE_INPUT = Deno.readTextFileSync("./input.txt");

const SAMPLES = {
    GIVEN1, // 5
    GIVEN2, // 30
    PUZZLE_INPUT,
};

const input = SAMPLES.PUZZLE_INPUT;

const parse = () => {
    const pos = [];
    for (const [y, row] of input.split("\n").entries()) {
        for (const [x, cell] of row.split("").entries()) {
            if (cell === "#") pos.push([x, y]);
        }
    }
    return pos;
};

const findSquare = (trees) => {
    const pos = [];
    for (const tree of trees) {
        const onX = trees.filter((t) => t !== tree && (t[1] === tree[1])).map((
            [x, y],
        ) => x - tree[0]);
        const onY = trees.filter((t) => t !== tree && t[0] === tree[0]).map((
            [x, y],
        ) => y - tree[1]);
        const yDiff = onY.filter(e => e > 0);
        const commons = onX.filter((e) => e > 0 &&  yDiff.includes(e ));
        const perfect = commons.map(e => [tree[0] + e, tree[1] +e]).filter(([x,y]) => trees.find(p => p[0] === x && p[1] === y))
        if (perfect.length !==0){
            pos.push(...perfect)
        }
    }
    console.log(pos.length)
};

const findInLine = (trees) => {
    const pairs = [];
    for (const tree of trees) {
        const current = [tree];
        for (const pairTree of trees) {
            if (tree !== pairTree) {
                if (tree[0] === pairTree[0] || tree[1] === pairTree[1]) {
                    current.push(pairTree);
                }
            }
        }
        pairs.push(current);
    }
    return pairs;
};

// console.log(input);
const main = (trees) => {
    // console.log({ trees });
    // const lines = findInLine(trees)
    // console.log(lines)
    findSquare(trees);
};

const trees = parse(input);
main(trees);
