// solution for https://adventofcode.com/2026/day/3 part 2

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
    
    findRegularSquares(topRow, leftCol)
    
    findRotatedSquares(topRow, leftCol)
}

function findRegularSquares(topRow, leftCol) {

    const spaceBelow = height - 1 - topRow
    
    const maxRightCol = Math.min(width - 1, leftCol + spaceBelow)

    for (let rightCol = leftCol + 1; rightCol <= maxRightCol; rightCol++) {

        if (lines[topRow][rightCol] != "#") { continue }

        const distance = rightCol - leftCol

        const bottomRow = topRow + distance

        if (lines[bottomRow][leftCol] != "#") { continue }

        if (lines[bottomRow][rightCol] != "#") { continue }

        squares += 1
    }
}

function findRotatedSquares(topRow, leftCol) {

    // corners in clockwise order:
    //
    // secondCorner is a candidate found through loops
    //
    // rowDistance = secondCornerRow - topRow
    // colDistance = secondCornerCol - leftCol
    //
    // thirdCornerRow = secondCornerRow + colDistance
    // thirdCornerCol = secondCornerCol - rowDistance
    // 
    // fourthCornerRow = thirdCornerRow - rowDistance            
    // fourthCornerCol = thirdCornerCol - colDistance


    // adjusting the formulas to the first corner:
    //
    // secondCornerRow = topRow + rowDistance
    // secondCornerCol = leftCol + colDistance
    //
    // thirdCornerRow = (topRow + rowDistance) + colDistance
    // thirdCornerCol = (leftCol + colDistance) - rowDistance
    //     
    // fourthCornerCol = thirdCornerCol - colDistance
    // fourthCornerCol = (leftCol + colDistance - rowDistance) - colDistance
    // fourthCornerCol = leftCol - rowDistance
    //    
    // fourthCornerRow = thirdCornerRow - rowDistance 
    // fourthCornerRow = (topRow + rowDistance + colDistance) - rowDistance            
    // fourthCornerRow = topRow + colDistance
    
    let maxRowDistance = height - 1 - topRow

    // the third corner needs at least one row below the second
    maxRowDistance -= 1

    // fourthCornerCol = leftCol - rowDistance
    // to stay inside the map, fourthCornerCol must be at least 0
    // so leftCol - rowDistance >= 0
    // therefore rowDistance <= leftCol is necessary
    if (maxRowDistance > leftCol) { maxRowDistance = leftCol }
    
    const maxRowForSecondCorner = topRow + maxRowDistance

    // the second corner starts at least one row below the first
    const minRowForSecondCorner = topRow + 1

    for (let secondCornerRow = minRowForSecondCorner; secondCornerRow <= maxRowForSecondCorner; secondCornerRow++) {

        const rowDistance = secondCornerRow - topRow

        // the second corner moves right from the first
        let maxColDistance = width - 1 - leftCol

        // thirdCornerRow = secondCornerRow + colDistance
        // to stay inside the map, thirdCornerRow must be at most height - 1
        // so secondCornerRow + colDistance <= height - 1
        // therefore colDistance <= height - 1 - secondCornerRow is necessary
        if (maxColDistance > height - 1 - secondCornerRow) {
            maxColDistance = height - 1 - secondCornerRow
        }
        
        const maxColForSecondCorner = leftCol + maxColDistance

        // the second corner starts at least one column to the right of the first
        const minColForSecondCorner = leftCol + 1

        for (let secondCornerCol = minColForSecondCorner; secondCornerCol <= maxColForSecondCorner; secondCornerCol++) {

            if (lines[secondCornerRow][secondCornerCol] != "#") { continue }

            const colDistance = secondCornerCol - leftCol

            const thirdCornerRow = secondCornerRow + colDistance
            const thirdCornerCol = secondCornerCol - rowDistance

            if (lines[thirdCornerRow][thirdCornerCol] != "#") { continue }

            const fourthCornerRow = thirdCornerRow - rowDistance
            const fourthCornerCol = thirdCornerCol - colDistance

            if (lines[fourthCornerRow][fourthCornerCol] != "#") { continue }

            squares += 1
        }
    }
}
   
console.time("execution time")
main()
console.timeEnd("execution time") // 19ms
