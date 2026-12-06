// solution for https://adventofcode.com/2026/day/2 part 1

"use strict"

const input = Deno.readTextFileSync("day02-input.txt").trim()

function main() {

    const pattern = "roygbv"

    let distance = 0
    
    let lastStop = 0

    for (const c of input) { 
    
        let stop = pattern.indexOf(c)
        
        let step = stop - lastStop
        
        distance += step
        
        if (step <= 0) { distance += 6 }
        
        lastStop = stop
    }        
  
    console.log("the answer is", distance)
}

console.time("execution time")
main()
console.timeEnd("execution time") // 0ms
