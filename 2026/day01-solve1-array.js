// solution for https://adventofcode.com/2026/day/1 part 1

"use strict"

const input = Deno.readTextFileSync("day01-input.txt").trim()

// THIS SOLUTION ASSUMES MAX TOKEN VALUE IS 999 //

var indexA = -1
var amountA = 0

var indexB = -1
var amountB = 0

var indexC = -1
var amountC = 0

function main() {

    const data = new Array(1000)
        
    for (let n = 0; n < 1000; n++) { data[n] = 0 }

    const rawTokens = input.split("\n")

    for (const rawToken of rawTokens) { 
    
        const index = parseInt(rawToken)
        
        data[index] += 1
    }
        
    for (let n = 0; n < 1000; n++) {     

        const amount = data[n]
        
        if (amount > amountC) { indexC = n; amountC = amount; reorder() }        
    }
     
    console.log("the answer is", indexA * indexB * indexC)
}
    
function reorder() {

    let temp = 0

    if (amountC > amountB) {
        temp = indexC; indexC = indexB; indexB = temp
        temp = amountC; amountC = amountB; amountB = temp    
    }
    
    if (amountB > amountA) {
        temp = indexB; indexB = indexA; indexA = temp
        temp = amountB; amountB = amountA; amountA = temp    
    }
    
    if (amountC > amountB) {
        temp = indexC; indexC = indexB; indexB = temp
        temp = amountC; amountC = amountB; amountB = temp    
    }
}

console.time("execution time")
main()
console.timeEnd("execution time") // 1ms
