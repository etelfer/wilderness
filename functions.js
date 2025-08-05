// Get the sum of all trail miles
const totalTrailKilometers = (trails) => {
    let total = 0
    for (const trail of trails) {
        total = (total + trail.length)
    }

    return total
}

// Get the shortest of all trails
const shortyTrail = (trailArray) => {
    let shortest = 1000000
    for (const trail of trailArray) {
        if(trail.length < shortest) {
            shortest = trail.length
        }
    }

    return shortest
}

// Get the longest of all trails
const longTrail = (allTrails) => {
    let longestTrail = 0
    for (const trail of allTrails) {
        if(trail.length > longestTrail) {
            longestTrail = trail.length
        }
    }

    return longestTrail
}

// Get the sum of all river kilometers
const totalRiverKilometers = (rivers) => {
    let total = 0
    for (const river of rivers) {
        total = (total + river.length)
    }

    return total
}

// Get the shortest of all rivers
const shortyRiver = (riverArray) => {
    let shortest = 1000000
    for (const river of riverArray) {
        if(river.length < shortest) {
            shortest = river.length
        }
    }

    return shortest
}

// Get the longest of all rivers
const longRiver = (allRivers) => {
    let longestRiver = 0
    for (const river of allRivers) {
        if(river.length > longestRiver) {
            longestRiver = river.length
        }
    }

    return longestRiver
}



module.exports = { totalTrailKilometers, shortyTrail, longTrail, totalRiverKilometers, shortyRiver, longRiver }