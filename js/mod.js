let modInfo = {
	name: "The H2 Tree",
	author: "H2_thesigma",
	pointsName: "H points",
	modFiles: ["layers.js", "tree.js"],

	discordName: "",
	discordLink: "",
	initialStartPoints: new Decimal (10), // Used for hard resets and new players
	offlineLimit: 0,  // In hours
}

// Set your version in num and name
let VERSION = {
	num: "0.0",
	name: "Literally nothing",
}

let changelog = `<h1>Changelog:</h1><br>
	<h3>v0.0</h3><br>
		- Added things.<br>
		- Added stuff.`

let winText = `nice bro, you beat my very first tmt mod. Now try my other games.`

// If you add new functions anywhere inside of a layer, and those functions have an effect when called, add them here.
// (The ones here are examples, all official functions are already taken care of)
var doNotCallTheseFunctionsEveryTick = ["blowUpEverything"]

function getStartPoints(){
    return new Decimal(modInfo.initialStartPoints)
}

// Determines if it should show points/sec
function canGenPoints(){
	return true
}

// Calculate points/sec!
function getPointGen() {
	if(!canGenPoints())
		return new Decimal(0)

	let gain = new Decimal(1)
	if (hasUpgrade("h2", 11)) gain = gain.times(2)
	if (hasUpgrade("h2", 13)) gain = gain.times(upgradeEffect("h2", 13))
	if (hasUpgrade("h2", 14)) gain = gain.times(upgradeEffect("h2", 14))
	if (hasUpgrade("h2", 15)) gain = gain.times(upgradeEffect("h2", 15))
	if (hasMilestone("h3", 0)) gain = gain.times(2)
	if (hasUpgrade("h3", 11)) gain = gain.times(upgradeEffect("h3", 11))
	if (hasUpgrade("h3", 12)) gain = gain.times(upgradeEffect("h3", 12))
	if (hasMilestone("h3", 6)) {
        let milestones =
            player.h3.milestones.length

        let eff =
            Decimal.pow(2, milestones)

        gain = gain.times(eff)
    }
	if (hasUpgrade("h2", 25)) gain = gain.times(3)
	if (hasUpgrade("h4", 11)) gain = gain.times(upgradeEffect("h4", 11))
	if (hasUpgrade("h4", 15)) {
		gain = gain.pow(3)
	}
	if (hasUpgrade("h4", 16)) {
		gain = gain.pow(2)
	}
	return gain
}

function gainExp() {
	let exp = new Decimal(1)
	return exp
}

// You can add non-layer related variables that should to into "player" and be saved here, along with default values
function addedPlayerData() { return {
	loops: new Decimal(0)
}}

// Display extra things at the top of the page
var displayThings = [
]

// Determines when the game "ends"
function isEndgame() {
	return player.loops.gte(5)
}



// Less important things beyond this point!

// Style for the background, can be a function
var backgroundStyle = {

}

// You can change this if you have things that can be messed up by long tick lengths
function maxTickLength() {
	return(3600) // Default is 1 hour which is just arbitrarily large
}

// Use this if you need to undo inflation from an older version. If the version is older than the version that fixed the issue,
// you can cap their current resources with this.
function fixOldSave(oldVersion){
}