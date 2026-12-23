// solution for https://adventofcode.com/2026/day/12 part 1

"use strict"

// The trick is that we don't need to know what a room looks like.
// We only need to know the shortest distances between its four doors.
//
// Each floor plan can therefore be replaced by just six distances
// (some of them may be infinite).
//
// Now comes the interesting part.
//
// When we assemble a 19 x 19 map of rooms we get 76 outer doors.
// However, by examining the input we discover that only the door
// in the middle of each side can possibly lead to another outer door.
// All the other doors lead to dead ends.
//
// This means that the entire assembly of 361 rooms can itself
// be treated as a single room with four doors and six distances.
//
// And this property holds at every level of expansion.
//
// So instead of expanding the maps we work backwards, starting
// with the floor plans and using Dijkstra to calculate the new
// distances at each level.
//
// The size of the problem remains the same throughout the process.
//
// Notice that this property is not guaranteed by the puzzle rules.
// It is a particularly convenient feature of the supplied input.

const input = Deno.readTextFileSync("day12-input.txt").replaceAll("\r", "").trim()

const north = 0
const east  = 1
const south = 2
const west  = 3

function main() {

    const maps = { }
    let distances = { }

    for (const block of input.split('Room "').slice(1)) {

        const name = block[0]

        const parts = block.trim().split(/\n\s*\n/)

        maps[name] = parts[1].split("\n")

        distances[name] = measureFloorPlan(parts[2].split("\n"))
    }

    // even with no expansions we must fill the initial map of T
    // with the floor plans of the rooms it requests

    for (let round = 0; round <= 8; round++) {

        const newDistances = { }

        for (const name in maps) {

            newDistances[name] = measureMap(maps[name], distances)
        }

        distances = newDistances
    }

    console.log("the answer is", distances.T[west][east].toString())
}

function measureFloorPlan(plan) {

    const size = plan.length
    const middle = Math.floor(size / 2)

    const paths = createPaths(size * size)
    const doors = []

    for (let row = 0; row < size; row++) {

        for (let col = 0; col < size; col++) {

            if (plan[row][col] == "#") { continue }

            const cell = row * size + col

            if (row == 0) { doors.push([ cell, north, col ]) }
            if (col == size-1) { doors.push([ cell, east, row ]) }
            if (row == size-1) { doors.push([ cell, south, col ]) }
            if (col == 0) { doors.push([ cell, west, row ]) }

            if (row > 0 && plan[row-1][col] == ".") { connect(paths, cell, cell-size, 1n) }
            if (col > 0 && plan[row][col-1] == ".") { connect(paths, cell, cell-1, 1n) }
        }
    }

    if (doors.length != 4 || doors.some(door => door[2] != middle)) {

        throw Error("expected one door in the middle of each side")
    }

    return measureDoors(paths, doors, middle)
}

function measureMap(map, distances) {

    const size = map.length

    // each room needs only four consecutive numbers, one per door

    const paths = createPaths(4 * size * size)
    const doors = []

    for (let row = 0; row < size; row++) {

        for (let col = 0; col < size; col++) {

            const room = 4 * (row * size + col)

            const table = distances[map[row][col]]

            // walking inside this room

            for (let a = 0; a < 4; a++) {

                for (let b = a+1; b < 4; b++) {

                    if (table[a][b] == null) { continue }

                    connect(paths, room+a, room+b, table[a][b])
                }
            }

            // crossing into the room above or the room to the left
            // connect works both ways

            if (row > 0) { connect(paths, room+north, room-4*size+south, 1n) }
            if (col > 0) { connect(paths, room+west, room-4+east, 1n) }

            if (row == 0) { doors.push([ room+north, north, col ]) }
            if (col == size-1) { doors.push([ room+east, east, row ]) }
            if (row == size-1) { doors.push([ room+south, south, col ]) }
            if (col == 0) { doors.push([ room+west, west, row ]) }
        }
    }

    return measureDoors(paths, doors, Math.floor(size / 2))
}

function createPaths(count) {

    const paths = []

    while (paths.length < count) { paths.push([ ]) }

    return paths
}

function connect(paths, a, b, steps) {

    paths[a].push([ b, steps ])
    paths[b].push([ a, steps ])
}

function measureDoors(paths, doors, middle) {

    const table = []

    for (let side = 0; side < 4; side++) { table.push([ null, null, null, null ]) }

    for (const [start, sideA, positionA] of doors) {

        const distances = findDistances(paths, start)

        for (const [end, sideB, positionB] of doors) {

            if (start == end || distances[end] == null) { continue }

            // a 19 x 19 map has 76 outer doors
            // entering through any of the 72 off-center doors
            // we can only leave through the very same door
            //
            // check this before throwing them away

            if (positionA != middle || positionB != middle) {

                throw Error("found a passage through an off-center door")
            }

            table[sideA][sideB] = distances[end]
        }
    }

    return table
}

// Dijkstra
function findDistances(paths, start) {

    const distances = []
    distances[start] = 0n

    const pending = [ [ start, 0n ] ]

    while (pending.length > 0) {

        // keep the shortest trip at the end of the list

        pending.sort((a, b) => a[1] == b[1] ? 0 : a[1] < b[1] ? 1 : -1)

        const [current, steps] = pending.pop()

        if (steps > distances[current]) { continue }

        for (const [next, extra] of paths[current]) {

            const total = steps + extra

            if (distances[next] != null && distances[next] <= total) { continue }

            distances[next] = total

            pending.push([ next, total ])
        }
    }

    return distances
}

console.time("execution time")
main()
console.timeEnd("execution time") // 330ms