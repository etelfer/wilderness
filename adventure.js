const { trails, rivers} = require("./data.js")

const { totalTrailKilometers, shortyTrail, longTrail, totalRiverKilometers, shortyRiver, longRiver } = require("./functions.js")

const { cheapTrailsArray, expensiveTrailsArray, cheapRiversArray, expensiveRiversArray } = require("./arrays.js")


console.log(`
    B J Ö R N ' S   W I L D N E R N E S S   A D V E N T U R E S
    ***********************************************************

                                                        ###
        ______                                         #o###
       /     /\     (              ______            #####o###
      /     /  \     )            /     /\          #o#\#|#/###
     /_____/----\_    (          /     /  \          ###\|/#o#
    '     '          ).         /_____/----\_         # }|{  #
   _ ___          O (:') o      '  '     '   '          }|{
  (@))_))        O ~/~~\~ o                             }|{
                  o     O                          ____/   \____
                     O
`)


console.log('***************************************************')
console.log('*****              T R A I L S                *****')
console.log('***************************************************')
const trailTotal = totalTrailKilometers(trails)
console.log(`We service ${trailTotal} kilometers of wilderness trails across the US`)

const shortTrail = shortyTrail(trails)
console.log(`The shortest trail is ${shortTrail} kilometers`)

const longestTrail = longTrail(trails)
console.log(`The longest trail is ${longestTrail} kilometers`)

console.log(``)

console.log(`The least expensive trails are`);
    for (const trail of cheapTrailsArray) {
        console.log(`\t${trail.trailName}`);
}

console.log(`The most expensive trails are`);
    for (const trail of expensiveTrailsArray) {
        console.log(`\t${trail.trailName}`);
}

console.log(``)

console.log('TRAIL DETAILS:')
console.log('---------------------------------')

for (const trail of trails) {
    console.log(`${trail.trailName} starts at [${trail.latitude}, ${trail.longitude}] and is ${trail.length} kilometers long.
The highlighted plant for the trip is ${trail.plantHighlight}.
`)
}

console.log(``)

console.log('***************************************************')
console.log('*****              R I V E R S                *****')
console.log('***************************************************')
const riverTotal = totalRiverKilometers(rivers)
console.log(`We service ${riverTotal} kilometers of rivers across the US`)

const shortRiver = shortyRiver(rivers)
console.log(`The shortest river is ${shortRiver} kilometers`)

const longestRiver = longRiver(rivers)
console.log(`The longest river is ${longestRiver} kilometers`)

console.log(``)

console.log(`The least expensive rivers are`);
    for (const river of cheapRiversArray) {
        console.log(`\t${river.riverName}`);
}

console.log(``)

console.log(`The most expensive rivers are`);
    for (const river of expensiveRiversArray) {
        console.log(`\t${river.riverName}`);
}

console.log(``)

console.log('RIVER DETAILS:')
console.log('---------------------------------')

for (const river of rivers) {
    console.log(`${river.riverName} starts at [${river.latitude}, ${river.longitude}] and is ${river.length} kilometers long.
The unique fish for the trip is ${river.uniqueFish}.
`)
}

