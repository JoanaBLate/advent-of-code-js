"use strict"

// solving the puzzle takes (my computer) 0.031s

// *** this program expects that both X and Y velocities are nonzero ***

const input = Deno.readTextFileSync("input.txt").trim()

const DATA = [ ]

const lowerLimit = 200000000000000

const upperLimit = 400000000000000


function main() {

    processInput()
    
    console.log("the answer is", compareAll())
}

///////////////////////////////////////////////////////////

function processInput() {
        
    const lines = input.split("\n")
    
    for (const line of lines) { 
    
        const parts = line.trim().split(" @ ")
        
        const positions = parts.shift().split(",")

        const pX = parseInt(positions.shift())
        const pY = parseInt(positions.shift())
        const __pZ = parseInt(positions.shift())

        const speeds = parts.shift().split(",")

        const vX = parseInt(speeds.shift())
        const vY = parseInt(speeds.shift())
        const __vZ = parseInt(speeds.shift())
        
        const data = createDataObject(pX, vX, pY, vY)
        
        DATA.push(data) 
    }
}

function createDataObject(xPosition, xSpeed, yPosition, ySpeed) {

    // time for going from X=0 to current X
    const timeFromXZero = xPosition / xSpeed 
    
    const yWhenXIsZero = yPosition - (ySpeed * timeFromXZero)
    
    // we will be measuring changes in Y 
    // per unit of change in X (time will be ignored)!
    const deltaYPerXUnit = (yPosition - yWhenXIsZero) / (xPosition - 0)
    
    return { 
        "xPosition": xPosition, 
        "yPosition": yPosition, 
        "xSpeed": xSpeed, 
        "ySpeed": ySpeed, 
        "yWhenXIsZero": yWhenXIsZero,
        "deltaYPerXUnit": deltaYPerXUnit
    }
}

///////////////////////////////////////////////////////////

function compareAll() {

    let count = 0
    
    const off = DATA.length
    
    for (let indexA = 0; indexA < off; indexA++) {
    
        for (let indexB = indexA + 1; indexB < off; indexB++) {
        
            if (match(DATA[indexA], DATA[indexB])) { count += 1 }
        }
    }
    return  count
}

// we consider A the master and B the
// follower that "tries" to "reach" A;
// time is not considered!
function match(a, b) {

    // when x is zero for both, B must close this vertical gap
    const yGapAtXZero = a.yWhenXIsZero - b.yWhenXIsZero

    // B reduces the vertical gap by this amount per unit of X
    const yGapReductionPerXUnit = b.deltaYPerXUnit - a.deltaYPerXUnit

    if (yGapAtXZero != 0  &&  yGapReductionPerXUnit == 0) { return false }
    
    // when the gap is positive and the reduction is negative
    // (or vice versa), the paths will intersect at a negative X
    
    const deltaXRequiredToCloseTheGap = yGapAtXZero / yGapReductionPerXUnit
    
    const xAtIntersection = 0 + deltaXRequiredToCloseTheGap
    
    // we only need to calculate Y for one path because we have just
    // calculated the exact change in X required to make both Y values equal
    const yAtIntersection = a.yWhenXIsZero + deltaXRequiredToCloseTheGap * a.deltaYPerXUnit
    
    const x = xAtIntersection
    const y = yAtIntersection

    if (x < lowerLimit) { return false }
    if (y < lowerLimit) { return false }

    if (x > upperLimit) { return false }
    if (y > upperLimit) { return false }
    
    // checking whether each object will reach the intersection
    // considering its direction of movement along the Y axis
    
    if (a.ySpeed > 0  &&  y < a.yPosition) { return false }
    if (a.ySpeed < 0  &&  y > a.yPosition) { return false }
    
    if (b.ySpeed > 0  &&  y < b.yPosition) { return false }
    if (b.ySpeed < 0  &&  y > b.yPosition) { return false }
    
    // since the intersection lies on both paths, checking just one axis
    // is enough to determine whether it is in the future or in the past

    return true
}

main()
