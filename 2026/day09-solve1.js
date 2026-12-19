// solution for https://adventofcode.com/2026/day/9 part 1

"use strict"

const input = Deno.readTextFileSync("day09-input.txt").trim()

var width = 0
var height = 0

const board = [ ]

const symbolPrintTime = { "|": 2, "-": 3, "F": 5, "7": 7, "L": 11, "J": 13 }

function main() {    

    const rawLines = input.split("\n")

    for (const rawLine of rawLines) { 
        
        const boardLine = rawLine.trim().split("")
        
        board.push(boardLine) 
    }
    
    width = board[0].length
    
    height = board.length
 
    solveCorners()

    while (solveBoard()) { }
        
    console.log("the answer is \n", calcBoardPrintTime())
}

function calcBoardPrintTime() {

    let time = 0
    
    for (let row = 0; row < height; row++) {
        for (let col = 0; col < width; col++) {
            
            const symbol = board[row][col]
            
            if (symbol == "#"  ||  symbol == ".") { continue }
        
            const factor = 1 + row + (col * 1000)
            
            time += factor * symbolPrintTime[symbol]
        }
    }
    return time
}

function solveCorners() {
    
    board[0][0] = "F"
    board[0][width -1] = "7"
    board[height-1][0] = "L"
    board[height-1][width -1] = "J"
}

function solveBoard() {
    
    let changed = false   

    for (let row = 0; row < height; row++) {
    
        for (let col = 0; col < width; col++) {
            
            const symbol = board[row][col]
            
            if (symbol != ".") { continue }
            
            const newSymbol = solvePosition(row, col)
            
            if (newSymbol == "?") { continue }
            
            board[row][col] = newSymbol
            
            changed = true
        }       
    }
    return changed
}

function solvePosition(row, col) {

    const above = getNeighbor(row - 1, col)
    
    const below = getNeighbor(row + 1, col)
    
    const left  = getNeighbor(row, col - 1)

    const right = getNeighbor(row, col + 1)
    
    const yesUp    = "|F7".includes(above)
    const yesDown  = "|LJ".includes(below)
    const yesLeft  = "-FL".includes(left)
    const yesRight = "-7J".includes(right)
    
    const noUp    = "#-LJ".includes(above)
    const noDown  = "#-F7".includes(below)
    const noLeft  = "#|7J".includes(left)
    const noRight = "#|FL".includes(right)
    
    if (yesUp && yesDown)    { return "|" }
    if (yesLeft && yesRight) { return "-" }
    if (yesUp && yesLeft)    { return "J" }
    if (yesUp && yesRight)   { return "L" }
    if (yesDown && yesLeft)  { return "7" }
    if (yesDown && yesRight) { return "F" }

    if (noUp && noDown)    { return "-" }
    if (noLeft && noRight) { return "|" }
    if (noUp && noLeft)    { return "F" }
    if (noUp && noRight)   { return "7" }
    if (noDown && noLeft)  { return "L" }
    if (noDown && noRight) { return "J" }
    
    return "?"
}

function getNeighbor(row, col) {

    if (row < 0) { return "#" }
    if (col < 0) { return "#" }
    
    if (row > height - 1) { return "#" }
    if (col > width - 1)  { return "#" }
    
    return board[row][col]
}

console.time("execution time")
main()
console.timeEnd("execution time") // 14ms
