"use strict"

// solving the puzzle takes (my computer) 0.025s

/*
     *NO* Gaussian Elimination
     *NO* Cramer's Rule
*/


// this program ASSUMES all numbers are INTEGERS (which is
// the pattern for AOC puzzles that handle amounts of trillions)
//
// there are pairs (even bigger groups) of hailstones that have the
// exact same speed on the same axis (X in this example)
//
// let's consider our rock chasing two stones from one of those pairs
// from behind (all speeds have the same sign)
//
// because their speed on axis X is the same, their distance from
// each other on axis X is ALWAYS the same (Math.abs(a.xPosition - b.xPosition))
//
// so, when the rock hits the first hailstone, the second hailstone becomes
// the only target and we know these variables:
//  - xSpeed of the target
//  - xDistance between the rock and the target
//
// and we can guess ALL integer speeds of the rock that will let it
// hit the target (second hailstone) at an integer time
//
// doing that for all pairs of hailstones, we find the only xSpeed that
// is common to all cases
//
// now we repeat the procedure for axis Y and axis Z


const input = Deno.readTextFileSync("input.txt").trim() 

const STONES = [ ]

const stonesByXSpeed = { }

const stonesByYSpeed = { }

const stonesByZSpeed = { }

function main() {

    processInput() 

    for (const stone of STONES) { fillMapsWith(stone) }
 
    const xSpeed = findWinnerSpeedFor(stonesByXSpeed, "x")
    const ySpeed = findWinnerSpeedFor(stonesByYSpeed, "y")
    const zSpeed = findWinnerSpeedFor(stonesByZSpeed, "z")

    // if the rock and a hailstone have the same speed (including the sign)
    // along an axis, and they must collide, their initial positions
    // along that axis must be the same
    
    const { stone, letter } = findSomeStoneWithMatchingSpeed(xSpeed, ySpeed, zSpeed)

    const knownPosition = stone[letter + "Position"]
    
    let speed = xSpeed
    if (letter == "y") { speed = ySpeed }
    if (letter == "z") { speed = zSpeed }
    
    const stone2 = findSomeStoneWithDifferentSpeedOnThisAxis(letter, speed)
    
    const deltaPosition = stone2[letter + "Position"] - knownPosition

    const deltaSpeed = speed - stone2[letter + "Speed"]

    const collisionTime = deltaPosition / deltaSpeed

    const xPosition = stone2.xPosition + (stone2.xSpeed - xSpeed) * collisionTime
    const yPosition = stone2.yPosition + (stone2.ySpeed - ySpeed) * collisionTime
    const zPosition = stone2.zPosition + (stone2.zSpeed - zSpeed) * collisionTime

    console.log("the answer is", xPosition + yPosition + zPosition)
}

///////////////////////////////////////////////////////////

function processInput() {
        
    const lines = input.split("\n")
    
    for (const line of lines) { 
    
        const parts = line.trim().split(" @ ")
        
        const positions = parts.shift().split(",")

        const pX = parseInt(positions.shift())
        const pY = parseInt(positions.shift())
        const pZ = parseInt(positions.shift())

        const speeds = parts.shift().split(",")

        const vX = parseInt(speeds.shift())
        const vY = parseInt(speeds.shift())
        const vZ = parseInt(speeds.shift())
        
        const data = createDataObject(pX, vX, pY, vY, pZ, vZ)
        
        STONES.push(data) 
    }
}

function createDataObject(xPosition, xSpeed, yPosition, ySpeed, zPosition, zSpeed) {

    return { "xPosition": xPosition, "yPosition": yPosition, "zPosition": zPosition,  
             "xSpeed": xSpeed, "ySpeed": ySpeed, "zSpeed": zSpeed }
}

function fillMapsWith(stone) {

    if (stonesByXSpeed[stone.xSpeed] == undefined) { stonesByXSpeed[stone.xSpeed] = [ ] }

    stonesByXSpeed[stone.xSpeed].push(stone)

    if (stonesByYSpeed[stone.ySpeed] == undefined) { stonesByYSpeed[stone.ySpeed] = [ ] }

    stonesByYSpeed[stone.ySpeed].push(stone)

    if (stonesByZSpeed[stone.zSpeed] == undefined) { stonesByZSpeed[stone.zSpeed] = [ ] }

    stonesByZSpeed[stone.zSpeed].push(stone)
}

// HOW TO FIND THE SPEED OF THE ROCK ON ONE AXIS
//
// take two hailstones, A and B, with the same speed S on this axis
// the rock has speed R, hits A at time tA and hits B at time tB
//
// between the two hits, the rock travels  R * (tB - tA)
// and the hailstones travel               S * (tB - tA)
// so the rock only "wins" (R - S) * (tB - tA) over them,
// and that must be exactly the distance between A and B
//
// times are integers, therefore:
//
//      (R - S) DIVIDES the distance between A and B
//
// example: S = 10 and distance = 6
// (R - S) can be 1, 2, 3, 6, -1, -2, -3 or -6
// so R can be 11, 12, 13, 16, 9, 8, 7 or 4
//
// each group of hailstones with the same speed gives a list like that,
// and the speed of the rock must be present in all of them
//
// *** I AM NOT MATHEMATICALLY SURE THAT THERE IS ONLY ONE WINNER PER AXIS ***
function findWinnerSpeedFor(map, letter) {

    const groups = createGroups(map, letter)

    // any group could generate the candidates; a small GCD
    // usually has few divisors, so there is less to test
    const smallestGroup = findGroupWithSmallestGcd(groups)

    for (const candidate of findCandidateSpeeds(smallestGroup)) {

        if (isAcceptedByAllGroups(candidate, groups)) { return candidate }
    }
}

// turns { speed: [ stones ] } into [ { speed, gcd } ]
function createGroups(map, letter) {

    const groups = [ ]

    for (const stones of Object.values(map)) {

        const gcd = findGcdOfDistances(stones, letter + "Position")

        // zero: a lonely stone (or all at the same position), tells us nothing
        if (gcd == 0) { continue }

        groups.push({ speed: stones[0][letter + "Speed"], gcd })
    }

    return groups
}

// if a number divides all distances, it divides their GCD (and vice versa),
// so we can keep this single number instead of all the distances
//
// measuring from the first stone is enough: the distance between
// any other two is the difference of two of these distances
function findGcdOfDistances(stones, field) {

    let gcd = 0

    for (const stone of stones) {

        const distance = Math.abs(stone[field] - stones[0][field])

        gcd = greatestCommonDivisor(gcd, distance)
    }

    return gcd
}

function findGroupWithSmallestGcd(groups) {

    let smallest = groups[0]

    for (const group of groups) {

        if (group.gcd < smallest.gcd) { smallest = group }
    }

    return smallest
}

// (R - S) = divisor  or  -divisor, therefore  R = S + divisor  or  S - divisor
function findCandidateSpeeds(group) {

    const candidates = [ ]

    for (const divisor of findAllIntegerDivisors(group.gcd)) {

        candidates.push(group.speed + divisor)
        candidates.push(group.speed - divisor)
    }

    return candidates
}

function isAcceptedByAllGroups(candidate, groups) {

    for (const group of groups) {

        if (!isAcceptedBy(candidate, group)) { return false }
    }

    return true
}

function isAcceptedBy(candidate, group) {

    const relativeSpeed = candidate - group.speed

    // with the same speed, the rock could not hit two different positions
    if (relativeSpeed == 0) { return false }

    return group.gcd % relativeSpeed == 0
}

function findAllIntegerDivisors(dividend) {

    const divisors = [ ]

    // best system for efficiency
    const maxDivisor = Math.floor(Math.sqrt(dividend))
    
    for (let divisor = 1; divisor <= maxDivisor; divisor++) {

        if (dividend % divisor != 0) { continue }
        
        divisors.push(divisor)
        
        const complementaryDivisor = dividend / divisor

        if (complementaryDivisor != divisor) { divisors.push(complementaryDivisor) }
    }
    return divisors
}

function greatestCommonDivisor(a, b) {

    while (b != 0) {
        const remainder = a % b
        a = b
        b = remainder
    }

    return a
}

function findSomeStoneWithMatchingSpeed(xSpeed, ySpeed, zSpeed) {

    const speeds = { x: xSpeed, y: ySpeed, z: zSpeed }

    for (const letter of "xyz") {

        const stone = findStoneWithThisSpeedOnThisAxis(letter, speeds[letter])

        if (stone != null) { return { stone, letter } }
    }

    throw new Error("No stone with matching speed")
}

function findStoneWithThisSpeedOnThisAxis(letter, speed) {
    
    const field = letter + "Speed"
    
    for (const stone of STONES) {
    
        if (stone[field] == speed) { return stone }
    }
    return null
}

function findSomeStoneWithDifferentSpeedOnThisAxis(letter, speed) {

    const field = letter + "Speed"
    
    for (const stone of STONES) {
    
        if (stone[field] != speed) { return stone }
    }
    
    return null // will not happen
}

main()
