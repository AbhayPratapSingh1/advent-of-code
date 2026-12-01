const GIVEN =
  "57\n57\n55\n57\n76\n78\n57\n45\n43\n78\n43\n76\n43\n78\n57\n45\n57\n76\n43\n43\n76";

const PUZZLE_INPUT = Deno.readTextFileSync("./input.txt");

const SAMPLES = {
  GIVEN,
  PUZZLE_INPUT,
};

const input = SAMPLES.PUZZLE_INPUT

const parse = (input) => input.split("\n").map(Number);

const getFreq = (numbers) => {
  const countObj = {};
  for (const num of numbers) {
    countObj[num] = countObj[num] ? countObj[num] + 1 : 1;
  }
  return countObj;
};

const main = (numbers) => {
  const freq = getFreq(numbers);
  const topEntries = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0,3);
  const vals = topEntries.reduce((a, b) => a * Number(b[0]),1)
  console.log(vals);

};

const numbers = parse(input);
main(numbers);
