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

    for (let secondCornerRow = topRow + 1; secondCornerRow < height; secondCornerRow++) {

        for (let secondCornerCol = leftCol + 1; secondCornerCol < width; secondCornerCol++) {

            if (lines[secondCornerRow][secondCornerCol] != "#") { continue }

            const rowDistance = secondCornerRow - topRow
            const colDistance = secondCornerCol - leftCol

            const thirdCornerRow = secondCornerRow + colDistance
            if (thirdCornerRow >= height) { break }

            const thirdCornerCol = secondCornerCol - rowDistance
            if (thirdCornerCol < 0) { continue }

            if (lines[thirdCornerRow][thirdCornerCol] != "#") { continue }

            const fourthCornerRow = thirdCornerRow - rowDistance
            const fourthCornerCol = thirdCornerCol - colDistance

            // fourthCornerCol = thirdCornerCol - colDistance
            //
            // thirdCornerCol = secondCornerCol - rowDistance
            // so fourthCornerCol = (secondCornerCol - rowDistance) - colDistance
            //
            // secondCornerCol = leftCol + colDistance
            // so fourthCornerCol = ((leftCol + colDistance) - rowDistance) - colDistance
            //
            // then fourthCornerCol = leftCol - rowDistance
            //
            // the inner loop keeps secondCornerRow fixed
            // so rowDistance stays the same
            // so fourthCornerCol stays the same
            //
            // the outer loop increases secondCornerRow by 1
            // so rowDistance increases by 1
            // so fourthCornerCol decreases by 1
            //
            // once fourthCornerCol is negative, it stays negative
            if (fourthCornerCol < 0) { return }

            if (lines[fourthCornerRow][fourthCornerCol] != "#") { continue }

            squares += 1
        }
    }
}
    
console.time("execution time")
main()
console.timeEnd("execution time") // 23ms
