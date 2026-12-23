// solution for https://adventofcode.com/2026/day/10 part 2

"use strict"

// the current solution uses brute force (A* search algorithm)

// many optimizations were deliberately left out
// to keep the code simpler and easier to understand, 
// those optimizations would reduce execution time by about 75%


const input = Deno.readTextFileSync("day10-input.txt").replaceAll("\r", "").trim()

function main() {    

    let result = 1

    const blocks = input.split("\n\n")

    for (const block of blocks) { result *= processSector(block.split("\n")) }

    console.log("the answer is", result)
}

///////////////////////////////////////////////////////////////////////////////

function createCell(sector, width, height, row, col) {

    const symbol = sector[row][col]
            
    return { 
    
        "symbol": symbol, 
        
        "visited": (symbol == "#"),
        
        "upCount":    0,
        
        "downCount":  0,
        
        "leftCount":  0,
        
        "rightCount": 0,
         
        //  precomputed values to save time during the search //
    
        "up":   (row == 0  ||  sector[row-1][col] == "#") ? [row,col] : [row-1,col],
        
        "left": (col == 0  ||  sector[row][col-1] == "#") ? [row,col] : [row,col-1],
        
        "down":  (row+1 == height  ||  sector[row+1][col] == "#") ? [row,col] : [row+1,col],
        
        "right": (col+1 == width   ||  sector[row][col+1] == "#") ? [row,col] : [row,col+1],
        
        "positionAsString": row + "," + col + ","
    }
}   

///////////////////////////////////////////////////////////////////////////////

function processSector(sector) {
    
    const width  = sector[0].length
    const height = sector.length
    
    const board = [ ]
    
    const homes = [ ]
    
    const shelters = [ ]
    
    for (let row = 0; row < height; row++) {
        
        const boardLine = [ ]; board.push(boardLine)
                
        for (let col = 0; col < width; col++) {
            
            boardLine.push(createCell(sector, width, height, row, col))
            
            if (sector[row][col] == "@") { homes.push([row, col]) }
            
            if (sector[row][col] == "S") { shelters.push([row, col]) }
        }
    }
    
    for (const coord of shelters) { markCommandCountsFromShelter(board, coord[0], coord[1]) }
 
    return search(board, homes, shelters)
}

function markCommandCountsFromShelter(board, shelterRow, shelterCol) {
    
    board[shelterRow][shelterCol].visited = true
     
    const todo = [ [ shelterRow, shelterCol ] ]
    
    while (todo.length != 0) {
    
        const [ row, col ] = todo.shift() 
        
        const cell = board[row][col]

        // as the board has a border of walls and we start from a valid
        // cell, there is no need to check for out-of-bounds coordinates
        const above = board[row-1][col]
        const below = board[row+1][col]
        const left  = board[row][col-1]
        const right = board[row][col+1]
        
        if (!above.visited) {
            inheritCellCounts(cell, above)
            above.downCount += 1
            todo.push([ row-1, col ])
        }
        if (! below.visited) { 
            inheritCellCounts(cell, below)
            below.upCount += 1
            todo.push([ row+1, col ]) 
        }
        if (! left.visited) {
            inheritCellCounts(cell, left)
            left.rightCount += 1
            todo.push([ row, col-1 ]) 
        }
        if (! right.visited) { 
            inheritCellCounts(cell, right)
            right.leftCount += 1
            todo.push([ row, col+1 ])
        }
    }
}

function inheritCellCounts(previousCell, cell) {

    cell.visited    = true
    cell.upCount    = previousCell.upCount
    cell.downCount  = previousCell.downCount
    cell.leftCount  = previousCell.leftCount
    cell.rightCount = previousCell.rightCount
}

// NOC means number of commands
function findMostOptimisticNOC(board, positions) {

    let upCount    = 0 
    let downCount  = 0 
    let leftCount  = 0 
    let rightCount = 0 

    for (const position of positions) {
    
        const [ row, col ] = position
        
        const cell = board[row][col]
        
        if (cell.upCount    > upCount)    { upCount    = cell.upCount }
        if (cell.downCount  > downCount)  { downCount  = cell.downCount }
        if (cell.leftCount  > leftCount)  { leftCount  = cell.leftCount }
        if (cell.rightCount > rightCount) { rightCount = cell.rightCount }
    }
    
    return upCount + downCount + leftCount + rightCount
}

///////////////////////////////////////////////////////////////////////////////

function search(board, homes, shelters) {

    const homesAsString = homes.join(",") + ","
    
    const sheltersAsString = shelters.join(",") + ","

    const lowestExecutedNOC = { } // { positionsAsString: lowestNumberOfAlreadyExecutedCommands }

    // priority = numberOfCommandsAlreadyExecuted + optimisticNumberOfRemainingCommands

    const priorities = [ ] // ordered list of priorities (numbers) to be processed
    
    const todoListsByPriority = { } // { priority: [ nodes ] }

    lowestExecutedNOC[homesAsString] = 0

    const initialPriority = findMostOptimisticNOC(board, homes)

    priorities.push(initialPriority)
    
    const initialNode = { positions: homes, positionsAsString: homesAsString, executedNOC: 0 }

    todoListsByPriority[initialPriority] = [ initialNode ]

    const directions = [ "up", "down", "left", "right" ]

    const newPositions = Array(homes.length)

    while (priorities.length != 0) {

        const priority = priorities.shift()

        const todoList = todoListsByPriority[priority]

        while (todoList.length != 0) {

            const node = todoList.pop()

            // discards the node if another node reached
            // the same positions with fewer commands
            if (node.executedNOC > lowestExecutedNOC[node.positionsAsString]) { continue }

            if (node.positionsAsString == sheltersAsString) { return node.executedNOC }

            const newExecutedNOC = node.executedNOC + 1

            for (const direction of directions) {

                const newPositionsAsString = moveRobots(board, node.positions, direction, newPositions)

                const bestKnownNOC = lowestExecutedNOC[newPositionsAsString]

                if (bestKnownNOC != undefined && bestKnownNOC <= newExecutedNOC) { continue }

                lowestExecutedNOC[newPositionsAsString] = newExecutedNOC

                const optimisticNOC = findMostOptimisticNOC(board, newPositions)

                const newPriority = newExecutedNOC + optimisticNOC

                if (todoListsByPriority[newPriority] == undefined) {

                    todoListsByPriority[newPriority] = [ ]

                    priorities.push(newPriority)

                    priorities.sort((a, b) => a - b)
                }

                const newNode = {
                    positions: newPositions.slice(),
                    positionsAsString: newPositionsAsString,
                    executedNOC: newExecutedNOC
                }

                todoListsByPriority[newPriority].push(newNode)
            }
        }
    }
}

function moveRobots(board, positions, direction, newPositions) {

    let newPositionsAsString = ""

    for (let index = 0; index < positions.length; index++) {

        const position = positions[index]

        const [ row, col ] = position

        const cell = board[row][col]

        const newPosition = cell[direction]

        newPositions[index] = newPosition

        const [ newRow, newCol ] = newPosition

        newPositionsAsString += board[newRow][newCol].positionAsString
    }

    return newPositionsAsString
}

console.time("execution time")
main()
console.timeEnd("execution time") // 390ms
