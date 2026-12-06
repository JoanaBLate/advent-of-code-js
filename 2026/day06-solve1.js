// solution for https://adventofcode.com/2026/day/6 part 1

"use strict"

const input = Deno.readTextFileSync("day06-input.txt").trim()

const LIGHTS = { } // { light: [ connectedLight ] }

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
    
    let remainingKeys = Object.keys(LIGHTS)
    
    while (true) {
        
        remainingKeys = removePerifericLights(remainingKeys)
        
        if (remainingKeys.length == 1) { break }
    }
    
    console.log("the answer is", remainingKeys[0])
}

function removePerifericLights(remainingKeys) {

    let perifericKeys = [ ]
    
    let newRemainingKeys = [ ]
    
    for (const key of remainingKeys) {

        if (LIGHTS[key].length < 4) { perifericKeys.push(key) } else { newRemainingKeys.push(key) }
    }

    for (const key of perifericKeys) {

        for (const neighbor of LIGHTS[key]) {

            const connections = LIGHTS[neighbor]
            const index = connections.indexOf(key)

            connections.splice(index, 1)
        }
    }

    return newRemainingKeys
}

console.time("execution time")
main()
console.timeEnd("execution time") // 7ms
