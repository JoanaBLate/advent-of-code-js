// solution for https://adventofcode.com/2026/day/8 part 2

"use strict"

// expecting the seed has more than one character //

// NOT using math formulas //


/*
    HOW THE ALGORITHM WORKS

    in this example:
    - the seed is "abcde"
    - the password is 8 characters long
    - all positions start at 1

    here are the first 100 steps:
    
    step:   1    reading starts at:   1    writing starts at: 6
    step:   2    reading starts at:   2    writing starts at: 7
    step:   3    reading starts at:   3    writing starts at: 9
    step:   4    reading starts at:   4    writing starts at: 12
    step:   5    reading starts at:   5    writing starts at: 16
    step:   6    reading starts at:   6    writing starts at: 21
    step:   7    reading starts at:   7    writing starts at: 27
    step:   8    reading starts at:   8    writing starts at: 34
    step:   9    reading starts at:   9    writing starts at: 42
    step:  10    reading starts at:  10    writing starts at: 51
    step:  11    reading starts at:  11    writing starts at: 61
    step:  12    reading starts at:  12    writing starts at: 72
    step:  13    reading starts at:  13    writing starts at: 84
    step:  14    reading starts at:  14    writing starts at: 97
    step:  15    reading starts at:  15    writing starts at: 111
    step:  16    reading starts at:  16    writing starts at: 126
    step:  17    reading starts at:  17    writing starts at: 142
    step:  18    reading starts at:  18    writing starts at: 159
    step:  19    reading starts at:  19    writing starts at: 177
    step:  20    reading starts at:  20    writing starts at: 196
    step:  21    reading starts at:  21    writing starts at: 216
    step:  22    reading starts at:  22    writing starts at: 237
    step:  23    reading starts at:  23    writing starts at: 259
    step:  24    reading starts at:  24    writing starts at: 282
    step:  25    reading starts at:  25    writing starts at: 306
    step:  26    reading starts at:  26    writing starts at: 331
    step:  27    reading starts at:  27    writing starts at: 357
    step:  28    reading starts at:  28    writing starts at: 384
    step:  29    reading starts at:  29    writing starts at: 412
    step:  30    reading starts at:  30    writing starts at: 441
    step:  31    reading starts at:  31    writing starts at: 471
    step:  32    reading starts at:  32    writing starts at: 502
    step:  33    reading starts at:  33    writing starts at: 534
    step:  34    reading starts at:  34    writing starts at: 567
    step:  35    reading starts at:  35    writing starts at: 601
    step:  36    reading starts at:  36    writing starts at: 636
    step:  37    reading starts at:  37    writing starts at: 672
    step:  38    reading starts at:  38    writing starts at: 709
    step:  39    reading starts at:  39    writing starts at: 747
    step:  40    reading starts at:  40    writing starts at: 786
    step:  41    reading starts at:  41    writing starts at: 826
    step:  42    reading starts at:  42    writing starts at: 867
    step:  43    reading starts at:  43    writing starts at: 909
    step:  44    reading starts at:  44    writing starts at: 952
    step:  45    reading starts at:  45    writing starts at: 996
    step:  46    reading starts at:  46    writing starts at: 1041
    step:  47    reading starts at:  47    writing starts at: 1087
    step:  48    reading starts at:  48    writing starts at: 1134
    step:  49    reading starts at:  49    writing starts at: 1182
    step:  50    reading starts at:  50    writing starts at: 1231
    step:  51    reading starts at:  51    writing starts at: 1281
    step:  52    reading starts at:  52    writing starts at: 1332
    step:  53    reading starts at:  53    writing starts at: 1384
    step:  54    reading starts at:  54    writing starts at: 1437
    step:  55    reading starts at:  55    writing starts at: 1491
    step:  56    reading starts at:  56    writing starts at: 1546
    step:  57    reading starts at:  57    writing starts at: 1602
    step:  58    reading starts at:  58    writing starts at: 1659
    step:  59    reading starts at:  59    writing starts at: 1717
    step:  60    reading starts at:  60    writing starts at: 1776
    step:  61    reading starts at:  61    writing starts at: 1836
    step:  62    reading starts at:  62    writing starts at: 1897
    step:  63    reading starts at:  63    writing starts at: 1959
    step:  64    reading starts at:  64    writing starts at: 2022
    step:  65    reading starts at:  65    writing starts at: 2086
    step:  66    reading starts at:  66    writing starts at: 2151
    step:  67    reading starts at:  67    writing starts at: 2217
    step:  68    reading starts at:  68    writing starts at: 2284
    step:  69    reading starts at:  69    writing starts at: 2352
    step:  70    reading starts at:  70    writing starts at: 2421
    step:  71    reading starts at:  71    writing starts at: 2491
    step:  72    reading starts at:  72    writing starts at: 2562
    step:  73    reading starts at:  73    writing starts at: 2634
    step:  74    reading starts at:  74    writing starts at: 2707
    step:  75    reading starts at:  75    writing starts at: 2781
    step:  76    reading starts at:  76    writing starts at: 2856
    step:  77    reading starts at:  77    writing starts at: 2932
    step:  78    reading starts at:  78    writing starts at: 3009
    step:  79    reading starts at:  79    writing starts at: 3087
    step:  80    reading starts at:  80    writing starts at: 3166
    step:  81    reading starts at:  81    writing starts at: 3246
    step:  82    reading starts at:  82    writing starts at: 3327
    step:  83    reading starts at:  83    writing starts at: 3409
    step:  84    reading starts at:  84    writing starts at: 3492
    step:  85    reading starts at:  85    writing starts at: 3576
    step:  86    reading starts at:  86    writing starts at: 3661
    step:  87    reading starts at:  87    writing starts at: 3747
    step:  88    reading starts at:  88    writing starts at: 3834
    step:  89    reading starts at:  89    writing starts at: 3922
    step:  90    reading starts at:  90    writing starts at: 4011
    step:  91    reading starts at:  91    writing starts at: 4101
    step:  92    reading starts at:  92    writing starts at: 4192
    step:  93    reading starts at:  93    writing starts at: 4284
    step:  94    reading starts at:  94    writing starts at: 4377
    step:  95    reading starts at:  95    writing starts at: 4471
    step:  96    reading starts at:  96    writing starts at: 4566
    step:  97    reading starts at:  97    writing starts at: 4662
    step:  98    reading starts at:  98    writing starts at: 4759
    step:  99    reading starts at:  99    writing starts at: 4857
    step: 100    reading starts at: 100    writing starts at: 4956

    you may realize that:
    
        - the position 4956 was written in step 100
        
        - at step 100 the reading starts at position 100
        
        - the position 100 was written in step 14 
        
        - at step 14 the reading starts at position 14
        
        - the position 14 was written in step 4
    
    WE GET EACH CHARACTER OF THE PASSWORD BY REPEATEDLY JUMPING BACK UNTIL WE REACH THE START! 
*/


const input = Deno.readTextFileSync("day08-input.txt").trim()

const memory = [ ]
const memoryStep = 10000

function main() {    

    const rawLines = input.split("\n")

    const seed = rawLines.shift().trim().split(" ").pop()
    const passwordStart_ = parseInt(rawLines.shift().trim().split(" ").pop())
    const passwordLength = parseInt(rawLines.shift().trim().split(" ").pop())

    const passwordStart = 100000000000000 + passwordStart_
    
    fillMemory(seed.length, passwordStart)

    const result = findPassword(seed, passwordStart, passwordLength)

    console.log("the answer is ", result)
}

function findPassword(seed, passwordStart, passwordLength) {

    let password = ""

    for (let offset = 0; offset < passwordLength; offset++) {

        const seedPosition = findSeedPosition(seed.length, passwordStart + offset)

        password += seed[seedPosition - 1]
    }

    return password
}

// positions start at 1
function findSeedPosition(seedLength, writePosition) {

    if (writePosition <= seedLength) { return writePosition }

    const readPosition = findReadPosition(seedLength, writePosition)

    return findSeedPosition(seedLength, readPosition)
}

// positions start at 1
function findReadPosition(seedLength, writePosition) {

    if (writePosition <= seedLength) { return writePosition }

    let [ step, lastWritten ] = getInfoFromMemory(writePosition)

    while (lastWritten < writePosition) { step += 1; lastWritten += step }

    // the last letter written in this step came from read position 'step'    
    const distanceFromEnd = lastWritten - writePosition

    return step + distanceFromEnd
}

// memoization ////////////////////////////////////////////////////////////////

function getInfoFromMemory(writePosition) {

    let index = memory.length - 1

    while (memory[index] > writePosition) { index -= 1 }

    const step = index * memoryStep

    return [ step, memory[index] ]
}

function fillMemory(seedLength, passwordStart) {

    let step = 0

    let firstBlock = 0
    let secondBlock = 0

    for (let n = 0; n < memoryStep; n++) { step += 1; firstBlock += step  }

    for (let n = 0; n < memoryStep; n++) { step += 1; secondBlock += step }

    const increment = secondBlock - firstBlock

    let block = firstBlock
    let lastWritten = seedLength

    memory.push(lastWritten)

    while (lastWritten < passwordStart) {

        lastWritten += block

        memory.push(lastWritten)

        block += increment
    }
}

console.time("execution time")
main()
console.timeEnd("execution time") // 4ms
