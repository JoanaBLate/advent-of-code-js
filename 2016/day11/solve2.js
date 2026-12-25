"use strict"

// solving the puzzle takes (my computer) 80ms 

// STATE = [ elevator, generatorA, microchipA, generatorB, microchipB... ]
//
// this program uses a flat array to represent a state, 
// which, for efficiency, is stored as a single integer

// NOT using the A* algorithm, which would solve much faster

const input = Deno.readTextFileSync("input.txt").replaceAll("\r", "").trim()

var LENGTH = 0 // array length of each state representation

var TARGET = 0

const alreadyDone = { }

var currentToDoList = [ ]

var futureToDoList = [ ]

const tempState = [ ] // just for efficiency


function main() {
    
    const map = parseInput()
    
    map["elerium"]   = { "generator": 0, "microchip": 0 }
    map["dilithium"] = { "generator": 0, "microchip": 0 }
    
    const initialState = [ 0 ] // '0' is the elevator floor
    
    for (const chemical of Object.values(map)) { 
    
        initialState.push(chemical.generator)
        initialState.push(chemical.microchip)
    }
    
    LENGTH = initialState.length

    sortState(initialState)
    
    while (tempState.length < LENGTH) { tempState.push(0) }
    
    const initialStateAsNumber = arrayToNumber(initialState)

    alreadyDone[initialStateAsNumber] = true

    const targetState = Array(LENGTH).fill(3)
    
    TARGET = arrayToNumber(targetState) 
    
    currentToDoList.push(initialStateAsNumber)
    
    search()       
}

function parseInput() {
    
    const map = { }

    let floor = -1
    
    for (const phrase of input.split("\n")) { 

        floor += 1
    
        const tokens = phrase.trim().split(" ")
        
        while (tokens.length != 0) {
        
            const token = tokens.pop().replace(",", "").replace(".", "")
            
            if (token != "generator"  &&  token != "microchip") { continue }
            
            const name = tokens.pop().replace("-compatible", "")
            
            if (map[name] == undefined) { map[name] = { "generator": 0, "microchip": 0 } }
            
            map[name][token] = floor
        }
    }
    return map
}
  
// helpers ////////////////////////////////////////////////////////////////////

function numberToArray(number) {

    const array = new Array(LENGTH)

    for (let index = LENGTH - 1; index >= 0; index--) {

        array[index] = number % 4

        number = Math.floor(number / 4)
    }

    return array
}

function arrayToNumber(array) {

    let number = 0

    for (let index = 0; index < LENGTH; index++) { number = number * 4 + array[index] }

    return number
}

function stateIsForbidden(state, currentFloor, nextFloor) {
    
    // checking each microchip
    for (let indexM = 2; indexM < LENGTH; indexM += 2) {

        const microchipFloor = state[indexM]
        
        // this floor was not affected by the move
        if (microchipFloor != currentFloor  &&  microchipFloor != nextFloor) { continue }

        const generatorFloor = state[indexM - 1]

        // microchip is protected
        if (microchipFloor == generatorFloor) { continue }
        
        // looking for another generator in same microchip floor
        for (let indexG = 1; indexG < LENGTH; indexG += 2) {
            
            const otherGeneratorFloor = state[indexG]
            
            if (otherGeneratorFloor == microchipFloor) { return true }
        }
    }
    return false
}

// sort pairs by generator floor, then by microchip floor
// really avoids a lot of work!
function sortState(state) {

    for (let index = 3; index < LENGTH; index += 2) {

        const generator = state[index]
        const microchip = state[index + 1]

        let position = index

        while (position > 1) {

            const previousGenerator = state[position - 2]
            const previousMicrochip = state[position - 1]

            if (previousGenerator < generator) { break }

            if (previousGenerator == generator && previousMicrochip <= microchip) { break }

            state[position] = previousGenerator
            state[position + 1] = previousMicrochip

            position -= 2
        }

        state[position] = generator
        state[position + 1] = microchip
    }
}

// search /////////////////////////////////////////////////////////////////////

function search() {
    
    let round = 0
    
    while (true) {
    
        round += 1
        
        console.log("starting to search a queue with", currentToDoList.length, "nodes")
        
        while (currentToDoList.length > 0) {
            
            const stateAsNumber = currentToDoList.pop()
            
            if (stateAsNumber == TARGET) { console.log("minimum number of steps is", round -1); return }

            const state = numberToArray(stateAsNumber)
            
            const currentFloor = state[0] 
                
            for (let indexA = 1; indexA < LENGTH; indexA++) {
            
                if (state[indexA] != currentFloor) { continue }
                    
                shiftElevator(state, +1, indexA, -1) 
                shiftElevator(state, -1, indexA, -1) 
                
                for (let indexB = indexA + 1; indexB < LENGTH; indexB++) {

                    if (state[indexB] != currentFloor) { continue }

                    shiftElevator(state, +1, indexA, indexB) 
                    shiftElevator(state, -1, indexA, indexB) 
                }
            }
        }
        currentToDoList = futureToDoList

        futureToDoList = [ ]
    }
}

function shiftElevator(state, elevatorMove, indexA, indexB) { 

    const currentFloor = state[0]
    const nextFloor = currentFloor + elevatorMove
    
    if (nextFloor < 0) { return }
    if (nextFloor > 3) { return } 

    for (let index = 1; index < LENGTH; index++) { tempState[index] = state[index] }
    
    tempState[0] = nextFloor
    
    tempState[indexA] = nextFloor
    
    if (indexB != -1) { tempState[indexB] = nextFloor }
    
    if (stateIsForbidden(tempState, currentFloor, nextFloor)) { return } 
    
    sortState(tempState) 
    
    const tempStateAsNumber = arrayToNumber(tempState)
    
    if (alreadyDone[tempStateAsNumber]) { return }
    
    alreadyDone[tempStateAsNumber] = true
    
    futureToDoList.push(tempStateAsNumber)
}

main()
