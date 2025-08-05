
const { trails, rivers} = require("./data.js")

const cheapTrailsArray = []
for (const trail of trails) {
    if(trail.price == "$") {
        cheapTrailsArray.push(trail)
    }
}

    const expensiveTrailsArray = []
for (const trail of trails) {
    if(trail.price == "$$$$" || trail.price == "$$$$$") {
        expensiveTrailsArray.push(trail)
    }

    
}

const cheapRiversArray = []
for (const river of rivers) {
    if(river.price == "$") {
        cheapRiversArray.push(river)
    }
}

    const expensiveRiversArray = []
for (const river of rivers) {
    if(river.price == "$$$$" || river.price == "$$$$$") {
        expensiveRiversArray.push(river)
    }

    
}
module.exports = {cheapTrailsArray, expensiveTrailsArray, cheapRiversArray, expensiveRiversArray}