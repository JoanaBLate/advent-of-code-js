// solution for https://adventofcode.com/2026/day/9 part 2

"use strict"

const input =  Deno.readTextFileSync("day09-input.txt").trim()

const board = [ ]

var width = 0
var height = 0

const memory = { }

var boardSegments = [ ]

const allSteps = [ ]

const symbolPrintTime = { "|": 2, "-": 3, "F": 5, "7": 7, "L": 11, "J": 13 }

function main() {    
    
    const rawLines = input.split("\n")

    for (const rawLine of rawLines) { board.push(rawLine.trim().split("")) }
    
    width = board[0].length
    
    height = board.length

    solveCorners() // 13256 remain dots for my input
   
    while (solveBoardSimple()) { } // 1948 remain dots for my input
    
    initAllSteps()
    
    initBoardSegments()
    
    while (true) {
    
        let changed = false
        
        while (solveBoardSimple()) { changed = true } 

        resetBoardSegments()
        
        walkBoard()
    
        if (solvePositionsByUniqueStepAndReset()) { changed = true }
        
        if (! changed) { break }
    }
    
    console.log("the answer is ", calcBoardPrintTime())
}

///////////////////////////////////////////////////////////////////////////////

// does not overwrite '#'
function solveCorners() { 
    
    const top = 0
    const left = 0
    const right = width - 1
    const bottom = height - 1
    
    if (board[top][left] == ".") { board[top][left] = "F" }
    
    if (board[top][right] == ".") { board[top][right] = "7" }
    
    if (board[bottom][left] == ".") { board[bottom][left] = "L" }
    
    if (board[bottom][right] == ".") { board[bottom][right] = "J" }
}

function getNeighbor(row, col) {

    if (row < 0) { return "#" }
    if (col < 0) { return "#" }
    
    if (row > height - 1) { return "#" }
    if (col > width - 1)  { return "#" }
    
    return board[row][col]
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

///////////////////////////////////////////////////////////////////////////////

function solveBoardSimple() {

    let changed = false 
     
    for (let row = 0; row < height; row++) {
    
        for (let col = 0; col < width; col++) {
                   
            if (board[row][col] != ".") { continue }

            const options = findOptionsFor(row, col)
            
            if (options.length == 1) { board[row][col] = options; changed = true }
        }    
    }
    return changed
}  

function findOptionsFor(row, col) {

    const above = getNeighbor(row - 1, col)    
    const below = getNeighbor(row + 1, col)    
    const left  = getNeighbor(row, col - 1)
    const right = getNeighbor(row, col + 1)
    
    const key = above+below+left+right
    
    if (memory[key] != undefined) { return memory[key] }
    
    const yesUp    = "|F7".includes(above)
    const yesDown  = "|LJ".includes(below)
    const yesLeft  = "-FL".includes(left)
    const yesRight = "-7J".includes(right)
    
    const noUp    = "#-LJ".includes(above)
    const noDown  = "#-F7".includes(below)
    const noLeft  = "#|7J".includes(left)
    const noRight = "#|FL".includes(right)
        
    let options = "F7LJ-|"
    
    if (noUp)     { options = options.replace("|", "").replace("L", "").replace("J", "") }

    if (noDown)   { options = options.replace("|", "").replace("F", "").replace("7", "") }

    if (noLeft)   { options = options.replace("-", "").replace("J", "").replace("7", "") }

    if (noRight)  { options = options.replace("-", "").replace("F", "").replace("L", "") }

    if (yesUp)    { options = options.replace("-", "").replace("F", "").replace("7", "") }

    if (yesDown)  { options = options.replace("-", "").replace("L", "").replace("J", "") }

    if (yesLeft)  { options = options.replace("|", "").replace("F", "").replace("L", "") }

    if (yesRight) { options = options.replace("|", "").replace("7", "").replace("J", "") }

    memory[key] = options

    return options
}

///////////////////////////////////////////////////////////////////////////////

function initAllSteps() {
   
    for (let row = 0; row < height; row++) {
    
        const line = [ ]
    
        for (let col = 0; col < width; col++) { line.push("") }
        
        allSteps.push(line)
    }
}

function solvePositionsByUniqueStepAndReset() {
   
    let changed = false
    
    for (let row = 0; row < height; row++) {
    
        for (let col = 0; col < width; col++) { 
        
            if (allSteps[row][col].length == 1) { board[row][col] = allSteps[row][col]; changed = true }
            
            allSteps[row][col] = "" 
        }
    }
    return changed
}

///////////////////////////////////////////////////////////////////////////////

function initBoardSegments() {
   
    for (let row = 0; row < height; row++) {
    
        const line = [ ]
    
        for (let col = 0; col < width; col++) { line.push(0) }
        
        boardSegments.push(line)
    }
}

function resetBoardSegments() {
    
    for (let row = 0; row < height; row++) {
    
        for (let col = 0; col < width; col++) { boardSegments[row][col] = 0 }
    }
     
    let id = 0

    for (let row = 0; row < height; row++) {
    
        for (let col = 0; col < width; col++) { 
          
            if (boardSegments[row][col] != 0 ) { continue }
            
            if (board[row][col] == ".") { continue }
            if (board[row][col] == "#") { continue }
            
            id += 1
            markBoardSegment(id, row, col)    
        }
    }
}

function markBoardSegment(id, startRow, startCol) {
        
    const todo = [ [ startRow, startCol ] ]
    
    while (todo.length != 0) {

        const coord = todo.shift()
        
        const row = coord[0]
        const col = coord[1]
        
        const symbol = board[row][col]
        
        if (symbol == ".") { continue }
        
        boardSegments[row][col] = id
        
        const goesUp    = "|LJ".includes(symbol)  &&  boardSegments[row-1][col] == 0
        const goesDown  = "|F7".includes(symbol)  &&  boardSegments[row+1][col] == 0
        
        const goesLeft  = "-7J".includes(symbol)  &&  boardSegments[row][col-1] == 0
        const goesRight = "-FL".includes(symbol)  &&  boardSegments[row][col+1] == 0
    
        if (goesUp)    { todo.push([ row-1, col ]) }
        if (goesDown)  { todo.push([ row+1, col ]) } 
               
        if (goesLeft)  { todo.push([ row, col-1 ]) }
        if (goesRight) { todo.push([ row, col+1 ]) } 
    }
}

///////////////////////////////////////////////////////////////////////////////

// creates all valid values for each position;
// when only one value remains, other function
// will apply it as the answer for that position
function walkBoard() {
    
    for (let row = 0; row < height; row++) {
    
        for (let col = 0; col < width; col++) {
        
            if (board[row][col] == ".") { walkFrom(row, col) }
        }
    }    
}

function walkFrom(row, col) {
  
    const [ previousRow, previousCol ] = findPreviousRowColForPathBegin(row, col)

    if (previousRow == -1) { return } // not neighbor of a connected cell
    
    const connectionA = boardSegments[previousRow][previousCol]
     
    const options = findOptionsFor(row, col)
    
    for (const option of options) {
            
        board[row][col] = option
        
        const path = [ [previousRow, previousCol], [row, col] ]
        
        keepWalking(path, "*" + option, connectionA) // '*' is placehoder
        
        board[row][col] = "."
    }
}

function keepWalking(path, symbols, connectionA) {

    const recentSymbol = symbols.at(-1)
    
    const recent = path.at(-1)

    const old = path.at(-2)
    
    const [ row, col ] = findNextRowColInPath(recent[0], recent[1], recentSymbol, old[0], old[1])
    
    const options = findOptionsFor(row, col)
    
    if (options == "") { return } // corrupted path
    
    const nextSymbol = board[row][col]
    
    if (nextSymbol != ".") { // no need to check '#'
    
        const connectionB = boardSegments[row][col]
        
        if (connectionB == 0) { return } // bad path: closes inner lasso
                
        if (connectionB == connectionA) { return } // bad path: closes outer lasso
        
        markAllSteps(path, symbols) // good path!        
        return
    }
    
    for (const option of options) {
            
        board[row][col] = option
        
        const newPath = path.slice()
        newPath.push([row, col])
  
        keepWalking(newPath, symbols + option, connectionA) 
        
        board[row][col] = "."
    }
}

function findPreviousRowColForPathBegin(row, col) {

    if ("|F7".includes(getNeighbor(row-1, col))) { return [ row-1, col ] }

    if ("|LJ".includes(getNeighbor(row+1, col))) { return [ row+1, col ] }

    if ("-FL".includes(getNeighbor(row, col-1))) { return [ row, col-1 ] }

    if ("-7J".includes(getNeighbor(row, col+1))) { return [ row, col+1 ] }

    return [ -1, -1 ] // not on the edge
}   

function findNextRowColInPath(recentRow, recentCol, recentSymbol, oldRow, oldCol) { 

    const wasGoingUp    = recentRow < oldRow
    const wasGoingDown  = recentRow > oldRow
    const wasGoingLeft  = recentCol < oldCol
    const wasGoingRight = recentCol > oldCol
    
    let row = recentRow
    let col = recentCol
    
    if (recentSymbol == "|") { return wasGoingDown  ? [ row+1, col ] : [ row-1, col ] }
    
    if (recentSymbol == "F") { return wasGoingLeft  ? [ row+1, col ] : [ row, col+1 ] }
    
    if (recentSymbol == "7") { return wasGoingRight ? [ row+1, col ] : [ row, col-1 ] }
    
    if (recentSymbol == "-") { return wasGoingLeft  ? [ row, col-1 ] : [ row, col+1 ] }
    
    if (recentSymbol == "L") { return wasGoingLeft  ? [ row-1, col ] : [ row, col+1 ] }
    
    if (recentSymbol == "J") { return wasGoingDown  ? [ row, col-1 ] : [ row-1, col ] }
    
    console.log("error in function 'findNextRowColInPath'"); Deno.exit()
}

function markAllSteps(path, symbols) {

    // first position is placeholder: index starts at 1
    for (let index = 1; index < path.length; index++) { 
    
        const symbol = symbols[index]

        const row = path[index][0]
        const col = path[index][1]
        
        if (! allSteps[row][col].includes(symbol)) { allSteps[row][col] += symbol }
    }
}

console.time("execution time")
main()
console.timeEnd("execution time") // 52ms
