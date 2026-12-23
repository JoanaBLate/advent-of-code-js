// solution for https://adventofcode.com/2026/day/10 part 1

"use strict"

const input = Deno.readTextFileSync("day10-input.txt").replaceAll("\r", "").trim()

function main() {    

    let result = 1

    const sectors = input.split("\n\n")

    for (const sector of sectors) { 
        
        const board = [ ]
        
        const lines = sector.split("\n")
        
        for (const line of lines) { board.push(line.split("")) }
        
        result *= processBoard(board)
    }
        
    console.log("the answer is", result)
}

function processBoard(board) {
 
    const maxRow = board.length - 2
    const maxCol = board[0].length - 2
    
    let result = 0
    
    for (let row = 1; row <= maxRow; row++) {
    
        for (let col = 1; col <= maxCol; col++) {

            if (board[row][col] != "@") { continue }
            
            result += findDistanceFor(board, row, col)
        }
    }
    return result
}

function findDistanceFor(board, homeRow, homeCol) {

    let distance = -1
    
    let todo = [ [ homeRow, homeCol ] ]
    
    board[homeRow][homeCol] = "X"
    
    while (true) {
    
        distance += 1
    
        const future = [ ]

        while (todo.length > 0) {
   
            const [ row, col ] = todo.shift()
                  
            if (board[row][col] == "S") { return distance }

            grabNeighbor(row-1, col, board, future)
            grabNeighbor(row+1, col, board, future)
            grabNeighbor(row, col-1, board, future)
            grabNeighbor(row, col+1, board, future)
        }
        
        if (future.length == 0) { break }

        todo = future
    }
}

function grabNeighbor(row, col, board, future) {

    const c = board[row][col]
    
    if (c == "#") { return }
    if (c == "X") { return }
    if (c != "S") { board[row][col] = "X" }
    
    future.push([row, col])
}

console.time("execution time")
main()
console.timeEnd("execution time") // 2ms
