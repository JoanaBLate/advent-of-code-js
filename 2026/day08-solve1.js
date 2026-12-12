// solution for https://adventofcode.com/2026/day/8 part 1

"use strict"

const input = Deno.readTextFileSync("day08-input.txt").trim()

function main() {    

    const rawLines = input.split("\n")

    const seed = rawLines.shift().trim().split(" ").pop()
    const passwordStart = parseInt(rawLines.shift().trim().split(" ").pop())
    const passwordLength = parseInt(rawLines.shift().trim().split(" ").pop())
    
    const minimumSize = passwordStart + passwordLength - 1 // '-1' adjusts to zero base
    
    let text = seed
    let step = 0
    
    while (true) {
    
        step += 1

        const array = text.substr(step - 1, step).split("")

        array.reverse()

        text += array.join("")

        if (text.length >= minimumSize) { break }  
    }
    
    console.log("the answer is ", text.substr(passwordStart - 1, passwordLength))
}

console.time("execution time")
main()
console.timeEnd("execution time") // 0ms
