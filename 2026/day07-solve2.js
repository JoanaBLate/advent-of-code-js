// solution for https://adventofcode.com/2026/day/7 part 2

"use strict"

const input = Deno.readTextFileSync("day07-input.txt").trim()

const SET_RULES = [ ]

const FROM_RULES = [ ]

const BETWEEN_RULES = [ ]

const LOCATIONS = { }

function main() {    

    const rawLines = input.split("\n")

    for (const rawLine of rawLines) { parseLine(rawLine.trim()) }
    
    while (simplifyNamesInRulesOnce()) { }
  
    applySetRules()      
    
    while (true) {

        while (applyFromRules() + applyBetweenRules() != 0) { }
    
        if (locateByConnectingBetweenRules() == 0) { break }
    }
        
    const location = LOCATIONS["X"] 
    
    console.log("the answer is ", location.x + "," + location.y)
}

// parsing th einput //////////////////////////////////////////////////////////

function parseLine(line) {

    const tokens = line.split(" ")
    
    const name = tokens.shift() 
    
    tokens.shift() // 'is'
            
    const nextToken = tokens.shift()
    
    if (nextToken == "at") { parseLineAt(name, tokens); return }
    
    if (nextToken == "between") { parseLineBetween(name, tokens); return }
    
    parseLineFrom(name, nextToken, tokens)
}
    
function parseLineAt(name, tokens) {          
 
    const coords = tokens.shift().split(",")                
    
    const rule = { "name": name, "x": parseInt(coords[0]), "y": parseInt(coords[1]) }
    
    SET_RULES.push(rule)
}
  
function parseLineBetween(name, tokens) {
    
    const first = tokens.shift()
    const second = tokens.pop() // ignores 'and'        

    const rule = { "name": name, "first": first, "second": second } 

    BETWEEN_RULES.push(rule)
}

function parseLineFrom(name, nextToken, tokens) {
   
    const distances = nextToken.split(",")

    const distanceX = parseInt(distances[0])
    const distanceY = parseInt(distances[1])
    
    const from = tokens.pop() // ignores 'from'
    
    const rule = { "name": name, "from": from, "distanceX": distanceX, "distanceY": distanceY }

    FROM_RULES.push(rule)
}

// simplifying names //////////////////////////////////////////////////////////

// locations that have an identical rule are just one location //

function simplifyNamesInRulesOnce() {

    const synonyms = findSynonyms() // list of groups
    
    if (synonyms.length == 0) { return false }

    mergeSynonymsGroups(synonyms) // may keep empty groups

    for (const group of synonyms) { 
        
        rearrangeDuplicatedItems(group,"SHOVEL")
        rearrangeDuplicatedItems(group, "X") // must be the last one, so it will survive
    } 
    
    const canonicalMap = createCanonicalMap(synonyms) 
    
    applyCanonicalNamesToRules(canonicalMap)
    
    return true  
}

function findSynonyms() {

    const map = { }

    for (const rule of FROM_RULES) {
    
        setCompactRule(map, [rule.from, rule.distanceX, rule.distanceY].join(","), rule.name)
        setCompactRule(map, [rule.name, -rule.distanceX, -rule.distanceY].join(","), rule.from)
    }
    
    for (const rule of BETWEEN_RULES) {
    
        setCompactRule(map, [rule.first, rule.second].join(","), rule.name)
        setCompactRule(map, [rule.second, rule.first].join(","), rule.name) 
        
        // endpoints
        // TKKG is between QBQMK and MFH
        // TKKG is between MFH and GBJHFJ
        setCompactRule(map, [rule.name, rule.first].join(","), rule.second)
        setCompactRule(map, [rule.name, rule.second].join(","), rule.first)
    }
    
    const synonyms = [ ] // list of groups
    
    for (const group of Object.values(map)) { if (group.length > 1) { synonyms.push(group) } }

    return synonyms
}

function setCompactRule(map, key, item) {

    if (map[key] == undefined) { map[key] = [ item ]; return } 
    
    if (! map[key].includes(item)) { map[key].push(item) }
}

function mergeSynonymsGroups(synonyms) {

    for (let indexA = 0; indexA < synonyms.length - 1; indexA++) {

        mergeGroupsIntoA(synonyms, indexA)
    }
}

function mergeGroupsIntoA(synonyms, indexA) {

    const groupA = synonyms[indexA]

    if (groupA.length == 0) { return }

    const startB = indexA + 1

    let indexB = startB - 1
    let hadMiss = false

    while (true) {

        indexB += 1

        if (indexB == synonyms.length) { return }

        const groupB = synonyms[indexB]

        if (groupB.length == 0) { continue }

        if (! groupsHaveCommonName(groupA, groupB)) { hadMiss = true; continue }

        const groupAGrew = transferGroupNames(groupA, groupB)

        if (hadMiss && groupAGrew) { hadMiss = false; indexB = startB - 1 }
    }
}

function groupsHaveCommonName(groupA, groupB) {

    for (const name of groupA) { if (groupB.includes(name)) { return true } }

    return false
}

function transferGroupNames(groupA, groupB) {

    const oldLength = groupA.length

    while (groupB.length > 0) {

        const name = groupB.pop()

        if (! groupA.includes(name)) { groupA.push(name) }
    }

    return groupA.length > oldLength
}

function rearrangeDuplicatedItems(group, target) {
    
    const index = group.indexOf(target)    
        
    if (index < 1) { return } // doesn't exist or is the first
           
    const temp = group[0]; group[0] = target; group[index] = temp
}

function  applyCanonicalNamesToRules(canonicalMap) {

    for (const rule of SET_RULES) {
    
        const canonical = canonicalMap[rule.name]             
        if (canonical != undefined) { rule.name = canonical }
    }

    for (const rule of FROM_RULES) {
    
        let canonical = canonicalMap[rule.name]        
        if (canonical != undefined) { rule.name = canonical }
        
        canonical = canonicalMap[rule.from]        
        if (canonical != undefined) { rule.from = canonical }
    }

    for (const rule of BETWEEN_RULES) {
    
        let canonical = canonicalMap[rule.name]        
        if (canonical != undefined) { rule.name = canonical }
        
        canonical = canonicalMap[rule.first]        
        if (canonical != undefined) { rule.first = canonical }
        
        canonical = canonicalMap[rule.second]        
        if (canonical != undefined) { rule.second = canonical }
    }
}

function createCanonicalMap(synonyms) {

    const map =  { }
    
    for (const group of synonyms) {

        const masterName = group.shift() // ok if undefined
        
        while (group.length > 0) { map[group.pop()] = masterName }
    }
    return map
}
    
// applying rules /////////////////////////////////////////////////////////////

// OK IF LOOP RUNS BACKARDS!
function removeRule(rules, index) { 

    const rule = rules[rules.length - 1]
    
    rules[index] = rule
    rules.pop()
}

function applySetRules() {

    for (const rule of SET_RULES) {

        LOCATIONS[rule.name] = { "x": rule.x, "y": rule.y }
    }
}

function applyFromRules() {

    const oldNumberOfRules = FROM_RULES.length

    for (let index = FROM_RULES.length - 1; index > -1; index--) { // runs backwards

        const rule = FROM_RULES[index]

        const location = LOCATIONS[rule.name]
        const from = LOCATIONS[rule.from]

        if (location == undefined  &&  from == undefined) { continue }

        if (location == undefined) {

            const x = from.x + rule.distanceX
            const y = from.y + rule.distanceY

            LOCATIONS[rule.name] = { "x": x, "y": y }
        }
        else if (from == undefined) {

            const x = location.x - rule.distanceX
            const y = location.y - rule.distanceY

            LOCATIONS[rule.from] = { "x": x, "y": y }
        }

        removeRule(FROM_RULES, index)
    }

    return FROM_RULES.length - oldNumberOfRules
}

function applyBetweenRules() {

    const oldNumberOfRules = BETWEEN_RULES.length

    for (let index = BETWEEN_RULES.length - 1; index > -1; index--) { // runs backwards

        const rule = BETWEEN_RULES[index]

        const middle = LOCATIONS[rule.name]
        const first = LOCATIONS[rule.first]
        const second = LOCATIONS[rule.second]

        if (middle == undefined) {

            if (first == undefined  ||  second == undefined) { continue }

            const x = (first.x + second.x) / 2
            const y = (first.y + second.y) / 2

            LOCATIONS[rule.name] = { "x": x, "y": y }
        }
        else if (first == undefined) { // middle exists

            if (second == undefined) { continue }

            const x = 2 * middle.x - second.x
            const y = 2 * middle.y - second.y

            LOCATIONS[rule.first] = { "x": x, "y": y }
        }
        else if (second == undefined) { // first exists, middle exists

            const x = 2 * middle.x - first.x
            const y = 2 * middle.y - first.y

            LOCATIONS[rule.second] = { "x": x, "y": y }
        }

        removeRule(BETWEEN_RULES, index) // also ok if all of them exist
    }

    return BETWEEN_RULES.length - oldNumberOfRules
}

// connecting between rules ///////////////////////////////////////////////////

// This algorithm finds the coordinates of a location that appears
// as the middle point in a BETWEEN rule.
//
// It needs another BETWEEN rule whose middle point has known coordinates
// and two FROM rules that connect the endpoints of the two BETWEEN rules.
//
// How it works:
//
// Start with a BETWEEN rule whose middle has known coordinates.
// Call its middle as M and its endpoints as A and B.
//
// Look for a FROM rule connecting A to another point C.
// Look for a FROM rule connecting B to another point D.
// Check that going from A to C gives the same displacement as going from B to D.
//
// If the displacements match, look for a BETWEEN rule with endpoints C and D.
// That rule gives us the name of their middle, N.
// Since both endpoints shifted by the same amount, their middle shifted by that amount too.
// Add that displacement to the coordinates of M to locate N.

function locateByConnectingBetweenRules() {

    let found = 0
    
    for (const rule of BETWEEN_RULES) {
    
        const middle = LOCATIONS[rule.name]
        
        if (middle == undefined) { continue }

        if (locateByConnectingBetweenRulesOnce(rule, middle)) { found += 1 }
        
    }
    return found
}

function locateByConnectingBetweenRulesOnce(rule, middle) {

    const connectionsFromFirstEnd = findConnectionsFrom(rule.first)
    if (connectionsFromFirstEnd.length == 0) { return false }

    const connectionsFromSecondEnd = findConnectionsFrom(rule.second)
    if (connectionsFromSecondEnd.length == 0) { return false }

    for (const firstConnection of connectionsFromFirstEnd) {
        for (const secondConnection of connectionsFromSecondEnd) {

            if (firstConnection.distanceX != secondConnection.distanceX) { continue }
            if (firstConnection.distanceY != secondConnection.distanceY) { continue }

            const firstDestination = firstConnection.destination
            const secondDestination = secondConnection.destination

            const middleName = findMatchingMiddlePoint(firstDestination, secondDestination)
            if (middleName == "") { continue }

            // both endpoints shifted by the same amount, so their middle did too
            const x = middle.x + firstConnection.distanceX
            const y = middle.y + firstConnection.distanceY

            LOCATIONS[middleName] = { x, y }
            return true
        }
    }
    return false
}

function findConnectionsFrom(endpoint) {

    const connections = [ ]

    for (const rule of FROM_RULES) {
    
        if (rule.from == endpoint) {
        
            connections.push({ destination: rule.name, distanceX: rule.distanceX, distanceY: rule.distanceY })
        }
        else if (rule.name == endpoint) {
        
            connections.push({ destination: rule.from, distanceX: -rule.distanceX, distanceY: -rule.distanceY })
        }
    }
    return connections
}

function findMatchingMiddlePoint(firstEnd, secondEnd) {

    for (const rule of BETWEEN_RULES) {

        if (LOCATIONS[rule.name] != undefined) { continue } // already located

        const sameOrder = rule.first == firstEnd && rule.second == secondEnd
        const reverseOrder = rule.first == secondEnd && rule.second == firstEnd

        if (sameOrder || reverseOrder) { return rule.name }
    }
    return ""
}

console.time("execution time")
main()
console.timeEnd("execution time") // 16ms
