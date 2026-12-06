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
    console.log("the answer is", findCenterLight())
}

function findCenterLight() {

    const orginalKeys = Object.keys(LIGHTS)
    
    let perifericKeys = [ ]
    
    for (const key of orginalKeys) {

        if (LIGHTS[key].length < 4) { perifericKeys.push(key) } 
    }
        
    while (true) {
        
        const nextPerifericKeys = [ ]
        
        for (const perifericKey of perifericKeys) {
        
            const neighborsOfThisPeriferic = LIGHTS[perifericKey]
            
            for (const neighbor of neighborsOfThisPeriferic) {
            
                const lights = LIGHTS[neighbor]
                
                if (lights.length < 4) { continue } // also periferic or already processed non-periferic
                
                nextPerifericKeys.push(neighbor)
                
                const index = lights.indexOf(perifericKey)
                
                lights.splice(index, 1)            
            }
        }
        perifericKeys = nextPerifericKeys
        
        if (perifericKeys.length == 1) { return perifericKeys[0] }
    }
}

console.time("execution time")
main()
console.timeEnd("execution time") // 6ms
