function hasUpgrade(layer, id) {
	if (!player[layer] || !player[layer].upgrades || !tmp[layer]) return false
	return ((player[layer].upgrades.includes(toNumber(id)) || player[layer].upgrades.includes(id.toString())) && !tmp[layer].deactivated)
}

function hasMilestone(layer, id) {
	if (!player[layer] || !player[layer].milestones || !tmp[layer]) return false
	return ((player[layer].milestones.includes(toNumber(id)) || player[layer].milestones.includes(id.toString())) && !tmp[layer].deactivated)
}

function hasAchievement(layer, id) {
	if (!player[layer] || !player[layer].achievements || !tmp[layer]) return false
	return ((player[layer].achievements.includes(toNumber(id)) || player[layer].achievements.includes(id.toString())) && !tmp[layer].deactivated)
}

function hasChallenge(layer, id) {
	if (!player[layer] || !player[layer].challenges || !tmp[layer]) return false
	return ((player[layer].challenges[id]) && !tmp[layer].deactivated)
}

function maxedChallenge(layer, id) {
	if (!player[layer] || !player[layer].challenges || !tmp[layer] || !tmp[layer].challenges || !tmp[layer].challenges[id]) return false
	return ((player[layer].challenges[id] >= tmp[layer].challenges[id].completionLimit) && !tmp[layer].deactivated)
}

function challengeCompletions(layer, id) {
	if (!player[layer] || !player[layer].challenges) return false
	return (player[layer].challenges[id])
}

function canEnterChallenge(layer, id){
	if (!tmp[layer] || !tmp[layer].challenges || !tmp[layer].challenges[id]) return true
	return tmp[layer].challenges[id].canEnter ?? true
}

function canExitChallenge(layer, id){
	if (!tmp[layer] || !tmp[layer].challenges || !tmp[layer].challenges[id]) return true
	return tmp[layer].challenges[id].canExit ?? true
}

function getBuyableAmount(layer, id) {
	return (player[layer].buyables[id])
}

function setBuyableAmount(layer, id, amt) {
	player[layer].buyables[id] = amt
}

function addBuyables(layer, id, amt) {
	player[layer].buyables[id] = player[layer].buyables[id].add(amt)
}

function getClickableState(layer, id) {
	return (player[layer].clickables[id])
}

function setClickableState(layer, id, state) {
	player[layer].clickables[id] = state
}

function getGridData(layer, id) {
	return (player[layer].grid[id])
}

function setGridData(layer, id, data) {
	player[layer].grid[id] = data
}

function upgradeEffect(layer, id) {
	if (!tmp[layer] || !tmp[layer].upgrades || !tmp[layer].upgrades[id]) return new Decimal(1)
	return (tmp[layer].upgrades[id].effect)
}

function challengeEffect(layer, id) {
	if (!tmp[layer] || !tmp[layer].challenges || !tmp[layer].challenges[id]) return new Decimal(1)
	return (tmp[layer].challenges[id].rewardEffect)
}

function buyableEffect(layer, id) {
	return (tmp[layer].buyables[id].effect)
}

function clickableEffect(layer, id) {
	return (tmp[layer].clickables[id].effect)
}

function achievementEffect(layer, id) {
	return (tmp[layer].achievements[id].effect)
}

function gridEffect(layer, id) {
	return (gridRun(layer, 'getEffect', player[layer].grid[id], id))
}