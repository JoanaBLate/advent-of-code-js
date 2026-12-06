// solution for https://adventofcode.com/2026/day/4 part 2

"use strict"

const input = Deno.readTextFileSync("day04-input.txt").trim()

function main() {
    
    const barcode = input.split("\n").join("")
    
    let length = 1
    
    for (; length < barcode.length; length++) { 
    
        if (foundSolution(barcode, length)) { break }    
    }
    
    console.log("the answer is", length)
}


function foundSolution(barcode, solutionLength) {

    let solution = [ ]
    
    while (solution.length < solutionLength) { solution.push("") }
    
    let barcodeIndex = -1
    
    for (const c of barcode) {
    
        barcodeIndex += 1
    
        if (c == "?") { continue }
        
        const solutionIndex = barcodeIndex % solutionLength
        
        if (solution[solutionIndex] == "") { solution[solutionIndex] = c; continue }
        
        if (solution[solutionIndex] != c) { return false }    
    }
    
    return true
}    

console.time("execution time")
main()
console.timeEnd("execution time") // 24ms
