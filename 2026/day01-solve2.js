// solution for https://adventofcode.com/2026/day/1 part 2

"use strict"

const input = Deno.readTextFileSync("day01-input.txt").trim()


function main() {

    const data = { } // { token: count }

    const rawTokens = input.split("\n")

    for (const rawToken of rawTokens) { 
    
        const token = rawToken.trim()
        
        if (data[token] == undefined) { data[token] = 0; continue }
        
        data[token] += 1
    }
    
    const items = Object.entries(data)
        
    const best = [ items.shift(),  items.shift(), items.shift() ]
    
    reorder(best)
    
    for (const item of items) {
    
        if (item[1] >= best[2][1]) { continue }
        
        best.pop()
        
        best.push(item)
    
        reorder(best)    
    }
    
    const a = parseInt(best[0][0])
    const b = parseInt(best[1][0])
    const c = parseInt(best[2][0])
  
    console.log("the answer is", a * b * c)
}
      
function reorder(list) {

    if (list[2][1] < list[1][1]) { swap(list, 1, 2) }
        
    if (list[1][1] < list[0][1]) { swap(list, 0, 1) } else { return }
    
    if (list[2][1] < list[1][1]) { swap(list, 1, 2) }
}

function swap(list, indexA, indexB) {

    const itemA = list[indexA]
    const itemB = list[indexB]
    
    list[indexA] = itemB
    list[indexB] = itemA
}

console.time("execution time")
main()
console.timeEnd("execution time") // 1ms
