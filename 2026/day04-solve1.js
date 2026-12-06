// solution for https://adventofcode.com/2026/day/4 part 1

"use strict"

const input = Deno.readTextFileSync("day04-input.txt").trim()

function main() {
    
    const barcodes = input.split("\n")

    let totalInstructions = 0
    
    for (const barcode of barcodes) { totalInstructions += processBarcode(barcode.trim()) }
  
    console.log("the answer is", totalInstructions)
}

// trying to solve by prefix solves too few barcodes (1% of all) 
function processBarcode(barcode) {

    while (barcode.endsWith("?")) { barcode = barcode.substring(0, barcode.length - 1) }

    let colors = "" // max colors is 6 (roygbv)
    
    for (const c of barcode) { 
        
        if (c == "?") { continue }
        
        if (! colors.includes(c)) { colors += c } 
    }
    
    // only "?" in barcode
    if (colors == "") { return 1 }
     
    if (colors.length == 1) { return 1 } 
    
    const solutionMinLength = colors.length
    const solutionMaxLength = barcode.length
    
    // solutionMaxLength need not to be tested (always works)
    for (let length = solutionMinLength; length < solutionMaxLength; length++) { 
    
        if (foundSolution(barcode, length)) { return length }    
    }
        
    return solutionMaxLength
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
console.timeEnd("execution time") // 4ms
