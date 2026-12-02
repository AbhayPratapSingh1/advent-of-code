
const SET = [..."roygbv"];

const PUZZLE_INPUT = Deno.readTextFileSync("./input.txt");

const SAMPLES = {
    GIVEN1: "roygbv",   // 11
    GIVEN2: "vbgyor" , // 30
    GIVEN3: "vvvvvv", // 35
    PUZZLE_INPUT,
};

const input = SAMPLES.PUZZLE_INPUT;



const main = (input) => {
    let current = 0;
    let d =0;
    for (const i of input){
        const at = SET.indexOf(i);
        if (current < at){
            d += at - current;
            current = at;
        } else{
            d += (SET.length + at) - current;
            current = at;
        }
    }    
    console.log(d);
    return d
};


main(input);
