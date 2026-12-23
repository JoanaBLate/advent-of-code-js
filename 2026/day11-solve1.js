// solution for https://adventofcode.com/2026/day/11 part 1

"use strict"

const input = Deno.readTextFileSync("day11-input.txt").replaceAll("\r", "").trim()

function main() {    

    let acc = 2026

    for (const line of input.split("\n")) { 
    
        const tokens = line.split(" ")
        
        tokens.shift() // acc
        tokens.shift() // =
        
        const tokenA = tokens.shift()
        
        const tokenSignal = tokens.shift()
        
        const tokenB = tokens.shift()
        
        const condition = parseCondition(tokens, acc)
        
        if (! condition) { continue }
        
        const a = (tokenA == "acc") ? acc : parseInt(tokenA)
        const b = (tokenB == "acc") ? acc : parseInt(tokenB)

        const signal = (tokenSignal == "+") ? +1 : -1
        
        if (condition) { acc = a + (signal * b) }
    }

    console.log("the answer is", acc)
}

function parseCondition(tokens, acc) {

    if (tokens.length == 0) { return true }
    
    const value = parseInt(tokens.pop())
    
    if (tokens.pop() == "<") { return acc < value }
    
     return acc > value
}

console.time("execution time")
main()
console.timeEnd("execution time") // 0ms
