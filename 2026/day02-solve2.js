// solution for https://adventofcode.com/2026/day/2 part 2

"use strict"

const input = Deno.readTextFileSync("day02-input.txt").trim()

var distance = 0

var lastStop = 0

function main() {

 // const pattern = "roygbv"
    
    let rCount = 0
    let oCount = 0
    let yCount = 0
    let gCount = 0
    let bCount = 0
    let vCount = 0

    for (const c of input) { 
    
        if (c == "r") { rCount += 1; continue }
        if (c == "o") { oCount += 1; continue }
        if (c == "y") { yCount += 1; continue }
        if (c == "g") { gCount += 1; continue }
        if (c == "b") { bCount += 1; continue }
        if (c == "v") { vCount += 1; continue }
    }  
        
    distance = rCount * 6 // ok if it is zero
    
    distance += walkColor(vCount, 5)
    
    distance += walkColor(bCount, 4)
    
    distance += walkColor(gCount, 3)
    
    distance += walkColor(yCount, 2)
    
    distance += walkColor(oCount, 1)    
    
    console.log("the answer is", distance)
}

function walkColor(count, currentStop) {

    if (count == 0) { return 0 }
    
    let distance = currentStop - lastStop
    
    if (distance < 0) { distance += 6 }    
    
    lastStop = currentStop
    
    count -= 1
    
    distance += count * 6 
    
    return distance
}

console.time("execution time")
main()
console.timeEnd("execution time") // 0ms
