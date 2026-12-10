// solution for https://adventofcode.com/2026/day/7 part 1

"use strict"

const input = Deno.readTextFileSync("day07-input.txt").trim()

const LOCATIONS = { } 

var locationsToProcess = [ ] // names of locations that need any processing

var newLocationsToProcess = [ ]

function main() {    

    const rawLines = input.split("\n")

    for (const rawLine of rawLines) { parseLineTokens(rawLine.trim().split(" ")) }
    
    const allNames = Object.keys(LOCATIONS)

    fillAllDependencies(allNames)
    
    const shovel = LOCATIONS["SHOVEL"]
    
    while (! shovel.located) { 
    
        processLocationsOnce() 
        
        locationsToProcess = newLocationsToProcess
        
        newLocationsToProcess = [ ]
    }
    
    console.log("the answer is ", shovel.x + "," + shovel.y)
}

// parsing ////////////////////////////////////////////////////////////////////

function createLocationObject() {

    const obj = {
        "x": 0,
        "y": 0,
        "located": false, // if true, x any are ok
        "fromList": [ ],
        "betweenList": [ ],
        "dependents": [ ]
    }
    Object.seal(obj)
    
    return obj
}

function parseLineTokens(tokens) {

    const name = tokens.shift() 
    
    const obj = getLocationObj(name)
    
    tokens.shift() // 'is'
            
    const nextToken = tokens.shift()
    
    // at    
    if (nextToken == "at") { 
        obj.located = true 
               
        const coords = tokens.shift().split(",")                
        obj.x = parseInt(coords[0])            
        obj.y = parseInt(coords[1])
        
        locationsToProcess.push(name)
        return
    }
    
    // between    
    if (nextToken == "between") { 
    
        const first = tokens.shift()
        const second = tokens.pop() // ignores 'and'        

        const data = { "first": first, "second": second, "gotFirst": false, "gotSecond": false }
    
        obj.betweenList.push(data)
        
        // ensuring all locations will be registered
        getLocationObj(first)
        getLocationObj(second)
        return
    }
    
    // from    
    const distances = nextToken.split(",")

    const distanceX = parseInt(distances[0])
    const distanceY = parseInt(distances[1])
    
    const reference = tokens.pop() // ignores 'from'
    
    const data = { "distanceX": distanceX, "distanceY": distanceY, "from": reference } 

    obj.fromList.push(data)
    
    // reversed from    
    const data2 = { "distanceX": -distanceX, "distanceY": -distanceY, "from": name }
    
    const obj2 = getLocationObj(reference) // also ensuring all locations will be registered
    
    obj2.fromList.push(data2)    
}

function fillAllDependencies(allNames) {

    for (const name of allNames) {
    
        const obj = LOCATIONS[name]
        
        for (const data of obj.fromList) {
        
            const obj2 = LOCATIONS[data.from]
            
            if (! obj2.dependents.includes(name)) { obj2.dependents.push(name) }        
        }
        
        for (const data of obj.betweenList) {
        
            const obj2 = LOCATIONS[data.first]
            
            if (! obj2.dependents.includes(name)) { obj2.dependents.push(name) }  
        
            const obj3 = LOCATIONS[data.second]
            
            if (! obj3.dependents.includes(name)) { obj3.dependents.push(name) }        
        }
    }
}

function getLocationObj(name) {

    let obj = LOCATIONS[name]
        
    if (obj != undefined) { return obj }
    
    obj = createLocationObject()
    
    LOCATIONS[name] = obj
    
    return obj
}

// processing /////////////////////////////////////////////////////////////////

function processLocationsOnce() {

    for (const name of locationsToProcess) {
    
        const obj = LOCATIONS[name]
        
        for (const dependent of obj.dependents) {
        
            updateDependentLocation(dependent, name)
        }
    }
}

function updateDependentLocation(dependent, reference) {

    const obj = LOCATIONS[dependent]
    
    if (obj.located) { return } 
    
    for (const data of obj.fromList) {
    
        if (data.from != reference) { continue }
        
        const referenceObj = LOCATIONS[reference]
        
        obj.x = referenceObj.x + data.distanceX
        obj.y = referenceObj.y + data.distanceY
        
        obj.located = true
        
        newLocationsToProcess.push(dependent)
        
        return // need no more processing
    }

    for (const data of obj.betweenList) {

        if (data.first == reference)  { data.gotFirst = true }
        if (data.second == reference) { data.gotSecond = true }
        
        if (!data.gotFirst  ||  !data.gotSecond) { continue }
            
        const first = LOCATIONS[data.first]
        const second = LOCATIONS[data.second]
        
        obj.x = (first.x + second.x) / 2
        obj.y = (first.y + second.y) / 2        
        
        obj.located = true
        
        newLocationsToProcess.push(dependent)
        
        return // need no more processing
    }
}

console.time("execution time")
main()
console.timeEnd("execution time") // 5ms
