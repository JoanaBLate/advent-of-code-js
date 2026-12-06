// solution for https://adventofcode.com/2026/day/1 part 2

"use strict"

const input = Deno.readTextFileSync("day01-input.txt").trim()

// THIS SOLUTION ASSUMES MAX TOKEN VALUE IS 999 //

var indexA = -1
var amountA = 999999

var indexB = -1
var amountB = 999999

var indexC = -1
var amountC = 999999

function main() {

    const data = new Array(1000)
        
    for (let index = 0; index < 1000; index++) { data[index] = 0 }

    const rawTokens = input.split("\n")

    for (const rawToken of rawTokens) { 
    
        const index = parseInt(rawToken)
        
        data[index] += 1
    }
        
    for (let index = 0; index < 1000; index++) {     

        const amount = data[index]
        
        if (amount == 0) { continue }
        
        if (amount < amountA) { 
            indexC = indexB
            amountC = amountB
            indexB = indexA
            amountB = amountA
            indexA = index
            amountA = amount
        }
        else if (amount < amountB) { 
            indexC = indexB
            amountC = amountB
            indexB = index
            amountB = amount
        }
        else if (amount < amountC) { 
            indexC = index
            amountC = amount
        }                
    }
     
    console.log("the answer is", indexA * indexB * indexC)
}
    
console.time("execution time")
main()
console.timeEnd("execution time") // 1ms
