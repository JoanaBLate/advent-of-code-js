// solution for https://adventofcode.com/2026/day/6 part 2

"use strict"

const input = Deno.readTextFileSync("day06-input.txt").trim()

const NORTH = 0
const EAST  = 1
const SOUTH = 2
const WEST  = 3

const LIGHTS = { } // { light: [ connectedLight ] }

var GRID_SIDE = 0

function main() {    

    const rawLines = input.split("\n")

    for (const rawLine of rawLines) {
    
        const parts = rawLine.trim().split("-")
        
        const light = parts.shift()
        
        const connecteds = parts.shift().split(",")
        
        if (LIGHTS[light] == undefined) { 
            
            LIGHTS[light] = connecteds 
        }
        else {
            for (const connected of connecteds) {
                
                if (LIGHTS[light].includes(connected)) { continue }
                
                LIGHTS[light].push(connected)
            }
        }
        
        for (const connected of connecteds) {
        
            if (LIGHTS[connected] == undefined) { LIGHTS[connected] = [ light ]; continue }
            
            if (LIGHTS[connected].includes(light)) { continue }
            
            LIGHTS[connected].push(light)        
        }
    }
    
    // now the input has been parsed //
    
    const allKeys = Object.keys(LIGHTS)
    
    GRID_SIDE = Math.pow(allKeys.length, 0.5)
        
    const grid = createMatchingGrid(allKeys)
    
    const [x1, y1] = findPositionInGrid(grid, "1")
    
    const deltaX = x1 - 47
    const deltaY = y1 - 30
    
    const [x2026, y2026] = findPositionInGrid(grid, "2026")
    
    const x = x2026 - deltaX
    const y = y2026 - deltaY
    
    console.log("the answer is", x + "," + y)
}

// all 8 grids ////////////////////////////////////////////////////////////////

function createMatchingGrid(allKeys) {

    const cornerLights = [ ]
    
    for (const key of allKeys) {
        
        if (LIGHTS[key].length == 2) { cornerLights.push(key) } 
    }
    
    let grid = null
    
    for (const cornerLight of cornerLights) {
        
        const [a, b] = LIGHTS[cornerLight]
    
        grid = createGridAndFillByCorner(cornerLight, a)
        
        if (gridMatchesRequirements(grid)) { return grid }

        grid = createGridAndFillByCorner(cornerLight, b)
        
        if (gridMatchesRequirements(grid)) { return grid }  
    }
}

// creating and filling one grid //////////////////////////////////////////////

// this function uses the system row,col
function createGridAndFillByCorner(cornerLight,nextNeighbor) {
    
    const grid = createGrid()
    
    fillTrueEdgeClockwise(grid, cornerLight, nextNeighbor)
    
    let distanceFromTrueEdge = 0
    
    while (true) {
    
        distanceFromTrueEdge += 1
    
        const edgePath = makeClockwiseEdgePath(distanceFromTrueEdge)
    
        if (edgePath.length == 1) { break } // already filled
    
        fillInnerEdgeClockwise(grid, edgePath)
    }    
    return grid
}
    
// this function uses the row,col system 
function fillTrueEdgeClockwise(grid, cornerLight, nextNeighbor) {
        
    grid[0][0] = cornerLight
    
    grid[0][1] = nextNeighbor
    
    const edgePath = makeClockwiseEdgePath(0)
    
    for (let index = 1; index < edgePath.length - 1; index++) {
    
        const previousSpot = edgePath[index - 1]
        
        const previousLight = grid[previousSpot[0]][previousSpot[1]]
        
        const currentSpot = edgePath[index]
        
        const currentLight = grid[currentSpot[0]][currentSpot[1]]
        
        const nextSpot = edgePath[index + 1]
        
        // 2 or 3 neighbors (depends whether current light is corner)
        const neighbors = LIGHTS[currentLight]
        
        for (const neighbor of neighbors) { 
        
            if (neighbor == previousLight) { continue }
            
            if (LIGHTS[neighbor].length < 4) { // neighbor is on the edge
            
                grid[nextSpot[0]][nextSpot[1]] = neighbor
            }
            else { // neighbor is on the next inner edge
            
                let row = currentSpot[0]
                let col = currentSpot[1]
                const side = currentSpot[2]
       
                if (side == NORTH) { row += 1 }
                if (side == SOUTH) { row -= 1 }
                if (side == EAST)  { col -= 1 }
                if (side == WEST)  { col += 1 }
            
                grid[row][col] = neighbor
            }
        }
    }
}

// this function uses the row,col system 
function fillInnerEdgeClockwise(grid, edgePath) {
    
    for (const spot of edgePath) {
    
        let row = spot[0]
        let col = spot[1]
        const side = spot[2]
        
        // always 4 neighbors, may have one "" among them
        const alreadyPlacedNeighbors = [ ] 
        
        alreadyPlacedNeighbors.push(grid[row-1][col]) // north
        alreadyPlacedNeighbors.push(grid[row+1][col]) // south
        
        alreadyPlacedNeighbors.push(grid[row][col-1]) // west
        alreadyPlacedNeighbors.push(grid[row][col+1]) // east

        const light = grid[row][col]
        
        // always 4 neighbors
        const neighbors = LIGHTS[light]
        
        for (const neighbor of neighbors) {
        
            if (alreadyPlacedNeighbors.includes(neighbor)) { continue }
   
            if (side == NORTH) { row += 1 }
            if (side == SOUTH) { row -= 1 }
            if (side == EAST)  { col -= 1 }
            if (side == WEST)  { col += 1 }
            
            grid[row][col] = neighbor
            
            break
        }
    }
}

// helper functions ///////////////////////////////////////////////////////////

function createGrid() {

    const grid = [ ]
    
    for (let n = 0; n < GRID_SIDE; n++) { grid.push([ ]) }
        
    for (const gridLine of grid) {
        
        for (let n = 0; n < GRID_SIDE; n++) { gridLine.push("") }
    }    
    return grid
}

// this function uses the row,col system 
// starts at the top left corner of the designed edge
function makeClockwiseEdgePath(outerLevel) {

    const minRow = outerLevel
    const minCol = outerLevel

    const maxRow = GRID_SIDE - 1 - outerLevel
    const maxCol = GRID_SIDE - 1 - outerLevel
    
    if (minRow == maxRow) { return [[minRow, minCol]] }
        
    const spots = [ ]
    
    for (let col = minCol; col <= maxCol; col++) { spots.push([minRow, col, NORTH]) } // full north side
    
    for (let row = minRow + 1; row < maxRow; row++)  { spots.push([row, maxCol, EAST]) } // short east side
    
    for (let col = maxCol; col >= minCol; col--)  { spots.push([maxRow, col, SOUTH]) } // full south side
    
    for (let row = maxRow - 1; row > minRow; row--)  { spots.push([row, minCol, WEST]) } // short west side
    
    return spots
}

// THIS FUNCTION USES THE X,Y SYSTEM
function findPositionInGrid(grid, target) {

    for (let x = 0; x < GRID_SIDE; x++) {
    
        for (let y = 0; y < GRID_SIDE; y++) {

            if (grid[x][y] == target) { return [ x, y ] }
        }
    }
}

// THIS FUNCTION USES THE X,Y SYSTEM
function gridMatchesRequirements(grid) {

    const [x1, y1] = findPositionInGrid(grid, "1")
    const [x2, y2] = findPositionInGrid(grid, "2")
    const [x3, y3] = findPositionInGrid(grid, "3")
   
    if (x1 - x2 != 47 - 29) { return false }
    if (x1 - x3 != 47 - 56) { return false }
    if (x2 - x3 != 29 - 56) { return false }
    
    if (y1 - y2 != 30 - 59) { return false }
    if (y1 - y3 != 30 - 35) { return false }
    if (y2 - y3 != 59 - 35) { return false }
    
    return true
}

console.time("execution time")
main()
console.timeEnd("execution time") // 6ms
