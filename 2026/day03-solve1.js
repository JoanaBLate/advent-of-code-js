// solution for https://adventofcode.com/2026/day/3 part 1

"use strict"

const input = Deno.readTextFileSync("day03-input.txt").trim()

var lines = null

var width = 0
var height = 0

var squares = 0

function main() {

    lines = input.split("\n")
    
    width = lines[0].length
    
    height = lines.length
    
    for (let row = 0; row < height; row++) {

        for (let col = 0; col < width; col++) { processPosition(row, col) }
    }
  
    console.log("the answer is", squares)
}

function processPosition(topRow, leftCol) {

    if (lines[topRow][leftCol] != "#") { return }
    
    const spaceBelow = height - 1 - topRow
    
    const maxRightCol = Math.min(width - 1, leftCol + spaceBelow)

    for (let rightCol = leftCol + 1; rightCol <= maxRightCol; rightCol++) {
    
        if (lines[topRow][rightCol] != "#") { continue }
        
        const distance = rightCol - leftCol
        
        const bottomRow = topRow + distance
        
        if (bottomRow >= height) { continue }        
        
        if (lines[bottomRow][leftCol] != "#") { continue }
        
        if (lines[bottomRow][rightCol] != "#") { continue }
        
        squares += 1    
    }
}

console.time("execution time")
main()
console.timeEnd("execution time") // 2ms
