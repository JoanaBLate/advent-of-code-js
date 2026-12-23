// solution for https://adventofcode.com/2026/day/11 part 2

"use strict"

const input = Deno.readTextFileSync("day11-input.txt").replaceAll("\r", "").trim()

function main() {    

    const lines = input.split("\n")
    
    let ranges = [ [ 2026, 2026 ] ]

    // runs the instructions backwards
    while (lines.length > 0) { ranges = updateRanges(ranges, lines.pop()) }

    console.log("the answer is", countItemsInRanges(ranges))
}

function updateRanges(ranges, line) {
 
    const tokens = line.split(" ")
    tokens.shift() // acc
    tokens.shift() //  =

    const tokenA = tokens.shift()

    const operator = tokens.shift()

    const tokenB = tokens.shift()
        
    const operand = parseInt((tokenA == "acc") ? tokenB : tokenA)
    
    // to be used by the condition
    let originalRanges = null
    
    if (tokens.length > 0) { originalRanges = ranges.map(range => range.slice()) }
    
    if (operator == "+") {   
    
        for (const range of ranges) { range[0] -= operand; range[1] -= operand }
    }    
    // operator == "-"
    else { 
        if (tokenA == "acc") {    
        
            for (const range of ranges) { range[0] += operand; range[1] += operand }
        }
        else { 
            // each range swaps its endpoints       
            for (const range of ranges) { 

                const min = range[0]
                const max = range[1]
            
                range[0] = operand-max
                range[1] = operand-min
            }
        }
    } 
    
    if (tokens.length == 0) { return ranges }
       
    return applyCondition(ranges, originalRanges, tokens)
}
    
function applyCondition(ranges, originalRanges, tokens) {

    // suppose we need 105 as the result of
    // "acc = acc + 10 if acc < 100"
    //
    // there are two ways to get it:
    // 95 satisfies the condition and becomes 105
    // 105 fails the condition and remains 105

    const value = parseInt(tokens.pop())
    const operator = tokens.pop()

    const newRanges = []

    if (operator == "<") {

        // assignment was executed: acc < value

        for (const [min, max] of ranges) {

            if (min >= value) { continue }

            newRanges.push([ min, Math.min(max, value - 1) ])
        }

        // assignment was skipped: acc >= value

        for (const [min, max] of originalRanges) {

            if (max < value) { continue }

            newRanges.push([ Math.max(min, value), max ])
        }
    }
    else { // operator == ">"

        // assignment was executed: acc > value

        for (const [min, max] of ranges) {

            if (max <= value) { continue }

            newRanges.push([ Math.max(min, value + 1), max ])
        }

        // assignment was skipped: acc <= value

        for (const [min, max] of originalRanges) {

            if (min > value) { continue }

            newRanges.push([ min, Math.min(max, value) ])
        }
    }

    return consolidateRanges(newRanges)
}

function consolidateRanges(ranges) {

    if (ranges.length < 2) { return ranges }

    ranges.sort((a, b) => a[0] - b[0])

    const newRanges = [ ranges[0] ]

    for (let index = 1; index < ranges.length; index++) {

        const previous = newRanges[newRanges.length - 1]

        const current = ranges[index]

        if (current[0] > previous[1] + 1) {

            newRanges.push(current)
            continue
        }

        // merging overlapping or adjacent ranges

        previous[1] = Math.max(previous[1], current[1])
    }

    return newRanges
}

// assuming ranges do not overlap
function countItemsInRanges(ranges) { 
    
    let count = 0
    
    for (const range of ranges) { count += range[1] - range[0] + 1 }
    
    return count
}

console.time("execution time")
main()
console.timeEnd("execution time") // 80ms
