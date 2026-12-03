const GIVEN1 = "#..#..#\n.......\n.......\n#..#..#\n.......\n.......\n#..#..#";
const GIVEN2 =
    "..#....\n....#..\n.#....#\n...#...\n#....#.\n..#....\n....#..\n";
const GIVEN3 = "#.###\n.##.#\n##.##\n.#.#.\n.##.#";
const GIVEN4 = "#######\n#######\n#######\n#######\n#######\n#######\n#######";
const PUZZLE_INPUT = Deno.readTextFileSync("./input.txt");

const SAMPLES = {
    GIVEN1, // 6
    GIVEN2, // 6
    GIVEN3, // 5
    GIVEN4, // 196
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

const isAt = (trees, x, y) => {
    return trees.some((t) => t[0] === x && t[1] === y);
};

const findSquare = (trees) => {
    let count = 0;
    for (const tree of trees) {
        for (const p2 of trees) {
            if (p2 === tree || p2[0] <= tree[0] || p2[1] < tree[1]) continue;

            const dx = p2[0] - tree[0];
            const dy = p2[1] - tree[1];

            const otX = tree[0] - dy;
            const otY = tree[1] + dx;
            if (!isAt(trees, otX, otY)) continue;

            const p4X = p2[0] - dy;
            const p4Y = p2[1] + dx;
            if (!isAt(trees, p4X, p4Y)) continue;
            count++;
        }
       
    }
    return count;
};

const main = (trees) => {
    const count = findSquare(trees);
    console.log({count})
};

const trees = parse(input);
main(trees);
