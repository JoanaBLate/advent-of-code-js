// solution for https://adventofcode.com/2026/day/5 part 2

"use strict"

const input = Deno.readTextFileSync("day05-input.txt").trim()

// THIS PROGRAM EXPECTS THAT THE INPUT NUMBERS ARE ALL BELLOW 10 (1 DIGIT ONLY) //

const APD = 0
const DIV = 1 // /
const MUL = 2 // *
const REP = 3 // ->
const OCT = 4 // oct
const BAK = 5 // bksp

const BUTTONS = [ ]

const allValues = { }

function main() {
    
    const rawTokens = input.split(" ")

    for (const rawToken of rawTokens) {
    
        const token = rawToken.trim().replace("[", "").replace("]", "")
            
        const button = { "operation": 0, "digit": 0, "digit2": 0 }
    
        if (token.length == "1") { button.operation = APD; button.digit = parseInt(token[0]) }
        
        else if (token[0] == "/") { button.operation = DIV; button.digit = parseInt(token.substring(1)) }
        
        else if (token[0] == "*") { button.operation = MUL; button.digit = parseInt(token.substring(1)) }
        
        else if (token == "oct") { button.operation = OCT; }
        
        else if (token == "bksp") { button.operation = BAK; }
        
        else { button.operation = REP; button.digit = parseInt(token[0]); button.digit2 = parseInt(token[3]) }
        
        BUTTONS.push(button)
    }
    
    for (const button of BUTTONS) { pressButton(button, 0) }

    let sum = 0
    
    for (const value of Object.values(allValues)) { sum += value }
  
    console.log("the answer is", sum)
}

function pressButton(button, previousValue) {

    let currentValue = 0
    
    if (button.operation == APD) { currentValue = (10 * previousValue) + button.digit }

    else if (button.operation == DIV) { currentValue = Math.floor(previousValue / button.digit) }

    else if (button.operation == MUL) { currentValue = previousValue * button.digit }
    
    else if (button.operation == BAK) { currentValue = Math.floor(previousValue / 10) }
    
    else if (button.operation == OCT) { currentValue = parseInt(previousValue.toString(8)) }

    else { // REP
        const target = "" + button.digit
        const substitute = "" + button.digit2
        
        let oldString = "" + previousValue
        let newString = ""
        
        for (const c of oldString) { newString += (c == target) ? substitute : c }
        
        currentValue = parseInt(newString)
    }

    if (currentValue > 9999) { return }
    
    if (allValues["" + currentValue] != undefined) { return } // already walked or set to walk
    
    allValues["" + currentValue] = currentValue

    for (const thisButton of BUTTONS) { pressButton(thisButton, currentValue) }
}

console.time("execution time")
main()
console.timeEnd("execution time") // 19ms
