// solution for https://adventofcode.com/2026/day/4 part 1

"use strict"

const input = Deno.readTextFileSync("day04-input.txt").trim()

const solutionsTable = { } // { simplifiedBarcode; smallestSolution }

function main() {
    
    const barcodes = input.split("\n")

    let totalInstructions = 0
    
    for (const barcode of barcodes) { totalInstructions += processBarcode(barcode.trim()) }
  
    console.log("the answer is", totalInstructions)
}

// trying to solve by prefix solves too few barcodes (1% of all) 
function processBarcode(barcode) {

    while (barcode.endsWith("?")) { barcode = barcode.substring(0, barcode.length - 1) }

    let originalColors = "" // max colors is 6 (roygbv)
    
    for (const c of barcode) { 
        
        if (c == "?") { continue }
        
        if (! originalColors.includes(c)) { originalColors += c } 
    }
    
    // only "?" in barcode
    if (originalColors == "") { return 1 }
     
    if (originalColors.length == 1) { return 1 } 
    
    // replacing original colors for the pattern "abcdef"

    let easyBarcode = ""
    
    for (const c of barcode) {
        
        if (c == "?") { easyBarcode += c; continue }
        
        easyBarcode += "abcdef"[originalColors.indexOf(c)]    
    }
    
    let result = solutionsTable[easyBarcode]
    
    if (result != undefined) { return result }
    
    const solutionMinLength = originalColors.length
    const solutionMaxLength = barcode.length
    
    let length = solutionMinLength
    
    let ok = false
    
    for (; length < solutionMaxLength; length++) { // solutionMaxLength need not to be tested (always works)
    
        if (foundSolution(easyBarcode, length)) { ok = true; break }    
    }
    
    result = ok ? length : solutionMaxLength
    
    solutionsTable[easyBarcode] = result
    
    return result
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
console.timeEnd("execution time") // 5ms
