addLayer("alpha", {
    name: "Alpha",
    symbol: "a",
    position: 0,
    tabFormat: {
    "Alpha": {
        content: [
            "main-display",
            "prestige-button",
            "upgrades",
            "milestones",
            "buyables",
        ]
    },
},

    startData() { return {
        unlocked: true,
        points: new Decimal(0),
    }},

    color: "#0011fc",

    resource: "Alpha points",

    baseResource: "H points",
    baseAmount() { return player.points },

    requires: new Decimal(100000),

    type: "normal",
    exponent: 0.5,

    row: "side",

    gainMult() {
        let gain = new Decimal(1)
        if (getBuyableAmount("alpha", 12).gte(1)) gain = gain.buyableEffect("alpha", 12)
        if (hasUpgrade("alpha", 11)) gain = gain.times(2)
        return gain
    },

  layerShown() {
    return hasUpgrade("h2", 24) || (player.alpha && player.alpha.points.gte(1))
    },
    update(diff) {

     let gain = buyableEffect("alpha", 11)

    if (getBuyableAmount("alpha", 12).gte(1))
        gain = gain.times(
            buyableEffect("alpha", 12)
        )

    player.alpha.points =
        player.alpha.points.add(
            gain.mul(diff)
        )
},
    upgrades: {
        11: {
            title: "unlock",
            description: "x2 alpha point gain",
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            cost: new Decimal(10000000),
        },
        12: {
            title: "unlock 2",
            description: "unlocks more alpha buyables",
            cost: new Decimal(100000000),
        },
    },
    buyables: {
 11: {
    title: "Alpha Generator",

    cost(x) {
        return new Decimal(5).pow(x)
    },

    effect(x) {
        return x.mul(2)
    },

    display() {

        let amt =
            getBuyableAmount(this.layer, this.id)

        return "Generate Alpha points passively<br><br>" +
        "Cost: " + format(this.cost(amt)) + " Alpha points<br>" +
        "Amount: " + format(amt) + " / " + this.purchaseLimit + "<br>" +
        "Effect: " +
        format(this.effect(amt)) +
        "/sec"
    },

    canAfford() {
        let amt = getBuyableAmount(this.layer, this.id)
        return player.alpha.points.gte(this.cost(amt))
    },

    buy() {
        let amt = getBuyableAmount(this.layer, this.id)
        player.alpha.points =
            player.alpha.points.sub(this.cost(amt))

        addBuyables(this.layer, this.id, 1)
    },
},
12: {
    title: "Alpha & H3 Booster",

    cost(x) {
        return new Decimal(4).pow(x)
    },
    effect(x) {
        return new Decimal(2).pow(x)
    },
    purchaseLimit: 15,

    display() {

        let amt =
            getBuyableAmount(this.layer, this.id)

        return "Double H3 and Alpha point gain<br><br>" +
        "Cost: " + format(this.cost(amt)) + " Alpha points<br>" +
        "Amount: " + format(amt) + " / " + this.purchaseLimit + "<br>" +
        "Effect: " +
        format(this.effect(amt)) +
        "x"
    },

    canAfford() {
        let amt = getBuyableAmount(this.layer, this.id)
        return player.alpha.points.gte(this.cost(amt)) && amt.lt(this.purchaseLimit)
    },

    buy() {
        let amt = getBuyableAmount(this.layer, this.id)
        player.alpha.points =
            player.alpha.points.sub(this.cost(amt))

        addBuyables(this.layer, this.id, 1)
    },
},
    },
})
addLayer("h2", {
    name: "H2", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "H2", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#0059ff",
    requires: new Decimal(10), // Can be a function that takes requirement increases into account
    resource: "H2 points", // Name of prestige currency
    baseResource: "H points", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        let mult = new Decimal(1)
        if (hasUpgrade("h2", 11)) mult = mult.times(2)
        if (hasUpgrade("h2", 12)) mult = mult.times(upgradeEffect("h2", 12))
        if (hasMilestone("h3", 0)) mult = mult.times(2)
        if (hasUpgrade("h3", 13)) mult = mult.times(upgradeEffect("h3", 13))
        if (hasMilestone("h4", 1)) mult = mult.times(3)
        if (hasMilestone("h4", 2)) mult= mult.times(4)
        if (hasUpgrade("h4", 12)) mult = mult.times(upgradeEffect("h4", 12))
        return mult
    },
    upgrades: {
        11: {
            title: "what a boost",
            description: "double your H2 and H point gain",
            cost: new Decimal(1),
            effect() { return new Decimal(2) },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        12: {
            title: "infinite hydrogen",
            description: "gain more H2 points based on your current H2 points",
            cost: new Decimal(10),
            effect() {
                let a = 10
                if (hasUpgrade("h3", 16)) a = 5

                return player.h2.points.add(1).log(a).add(1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return hasUpgrade("h2", 11) },
        },
        13: {
            title: "hydro doubler",
            description: "double H point gain",
            cost: new Decimal(15),
            effect() {
                return new Decimal(2)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return hasUpgrade("h2", 12) },
        },
        14: {
            title: "hydro triad",
            description: "triple H point gain",
            cost: new Decimal(50),
            effect() {
                return new Decimal(3)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return hasUpgrade("h2", 13) },
        },
        15: {
            title: "more fun",
            description: "x2 H point gain and unlock new layer",
            cost: new Decimal(100),
            effect() { return new Decimal(2) },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
            unlocked() { return hasUpgrade("h2", 14) },
        },
        21: {
            title: "better H point",
            description: "decrease 12's log by 5",
            cost: new Decimal(200),
            unlocked() { return hasUpgrade("h3", 13) },
            
        },
        22: {
            title: "easier H3",
            description: "decrease H3 requirement by /1.3",
            cost: new Decimal(500),
            unlocked() { return hasUpgrade("h2", 21) },
        },
        23: {
            title: "so easy",
            description: "decrease H3 requirement by /3.5 again",
            cost: new Decimal(1000),
            unlocked() { return hasMilestone("h3", 5) }
        },
        24: {
            title: "no more hydrogen now",
            description: "unlock a sub-layer",
            cost: new Decimal(10000),
            unlocked() { return hasUpgrade("h2", 23) }
        },
        25: {
            title: "simple",
            description: "x3 H point gain",
            cost: new Decimal(15000),
            unlocked() { return hasUpgrade("h3", 15) }
        },
    },
   doReset(resettingLayer) {
    if (layers[resettingLayer].row > this.row) {

        let keptUpgrades = []

        if (player.h3.points.gte(1))
            keptUpgrades.push(15)

        if (hasMilestone("h3", 3))
            keptUpgrades.push(11, 12, 13)

        if (hasMilestone("h3", 4))
            keptUpgrades.push(14)

        layerDataReset("h2", ["upgrades"])

        player.h2.upgrades = keptUpgrades
    }
},
    row: 0,
    branches: ["h3"],
    layerShown(){return true}
})
addLayer("h3", {
    name: "H3",
    symbol: "H3",
    position: 2,

    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},

    color: "#0703c4",

    resource: "H3 points",

    baseResource: "H2 points",
    baseAmount() { return player.h2.points },
    requires() {

    let req = new Decimal(100)

    if (hasUpgrade("h2", 22))
        req = req.div(1.3)
    if (hasUpgrade("h2", 23))
        req = req.div(3.5)

    return req
    },
    gainMult() {
        let gain = new Decimal(1)
        if (getBuyableAmount("alpha", 12).gte(1)) gain = gain.buyableEffect("alpha", 12)
        if (hasMilestone("h4", 0)) gain = gain.times(3)
        if (hasUpgrade("h4", 13)) gain = gain.times(upgradeEffect("h4", 13))
        return gain
    },

    type: "normal",
    exponent: 0.5,

    milestones: {
        0: {
            requirementDescription: "1 H3 point",
            effectDescription: "double your H2 point gain",

            done() {
                return player.h3.points.gte(1)
            },
        },
        1: {
            requirementDescription: "2 H3 points",
            effectDescription: "^1.1 H point gain",

            done() {
                return player.h3.points.gte(2)
            },
        },
        2: {
            requirementDescription: "3 H3 points",
            effectDescription: "unlock 3 new H3 upgrades",

            done() {
                return player.h3.points.gte(3)
            }
        },
        3: {
            requirementDescription: "5 H3 points",
            effectDescription: "keep 3 H2 upgrades on H3 reset",

            done() {
                return player.h3.points.gte(5)
            }
        },
        4: {
            requirementDescription: "20 H3 points",
            effectDescription: "keep 1 more H2 upgrade on H3 reset",

            done() {
                return player.h3.points.gte(20)
            }
        },
        5: {
            requirementDescription: "35 H3 points",
            effectDescription: "unlock even more H2 and H3 upgrades",

            done() {
                return player.h3.points.gte(35)
            }
        },
        6: {
            requirementDescription: "80 H3 points",
            effectDescription() {
                let milestones = player.h3.milestones.length
                let eff = Decimal.pow(2, milestones)

                return "milestones boost H point gain (starting at milestone 1)<br>Currently: " +
                    format(eff) + "x"
            },
            done() {
                return player.h3.points.gte(80)
            }
        },
        7: {
            requirementDescription: "50000 H3 points",
            effectDescription: "unlocks a new layer",

            done() {
                return player.h3.points.gte(50000)
            }
        },
    },
    upgrades: {
        11: {
            title: "self-made boost",
            description: "H point boosts itself at a reduced rate (it is recommened to get the fourth milestone first",
            cost: new Decimal(1),
            effect() {
                let b = 5
                if (hasUpgrade("h3", 14)) b = 2.5
                return player.points.add(1).log(b).add(1)
            },
            effectDisplay() {
                return format(upgradeEffect(this.layer, this.id)) + "x"
            },
            unlocked() { return hasMilestone("h3", 2) }
        },
        12: {
            title: "ew smol",
            description: "x1.5 H point",
            cost: new Decimal(5),
            effect() { return new Decimal(1.5) },
            effectDisplay() {
                return format(upgradeEffect(this.layer, this.id)) + "x"
            },
            unlocked() { return hasMilestone("h3", 2) }
        },
        13: {
            title: "Hydrogen",
            description: "x3 H2 point gain and unlock more H2 upgrades",
            cost: new Decimal(10),
            effect() { return new Decimal(3) },
            effectDisplay() {
                return format(upgradeEffect(this.layer, this.id)) + "x"
            },
            unlocked() { return hasMilestone("h3", 2) }
        },
        14: {
            title: "the air is all hydrogen now -someone probably",
            description: "x5 H2 point gain and improve H3 11's upgrade formula",
            cost: new Decimal(50),
            effect() { return new Decimal(5) },
            effectDisplay() {
                return format(upgradeEffect(this.layer, this.id)) + "x"
            },
            unlocked() { return hasMilestone("h3", 5) }
        },
        15: {
            title: "H",
            description: "x10 H2 point gain and unlock 1 more H2 upgrade",
            cost: new Decimal(80),
            effect() { return new Decimal(10) },
            effectDisplay() {
                return format(upgradeEffect(this.layer, this.id)) + "x"
            },
            unlocked() { return hasMilestone("h3", 5) }
        },
    },

    layerShown() {
        return player.h2.points.gte(100) || player.h3.points.gte(1) || player.h4.points.gte(1)
    },

    onPrestige() {
        player.h3.unlocked = true
    },

    row: 1,
    position: 2,
})
addLayer("h4", {
    name: "H4",
    symbol: "H4",
    row: 2,
    position: 1,

    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},

    color: "rgb(22, 11, 145)",

    resource: "H4 points",

    baseResource: "H3 points",
    baseAmount() { return player.h3.points },

    requires: new Decimal(100000),

    type: "normal",
    exponent: 0.5,
    gainMult() {
        let gain = new Decimal(1)
        if (hasUpgrade("h4", 14)) gain = gain.times(upgradeEffect("h4", 14))
        if (hasMilestone("h4", 1)) gain = gain.times(3)
        return gain
    },

     milestones: {
        0: {
            requirementDescription: "1 H4 point",
            effectDescription: "triple your H3 point gain and unlocks 4 H4 upgrades",

            done() {
                return player.h4.points.gte(1)
            },
        },
        1: {
            requirementDescription: "10 H4 points",
            effectDescription: "triple your H4 point gain",

            done() {
                return player.h4.points.gte(10)
            },
        },
        2: {
            requirementDescription: "100 H4 points",
            effectDescription: "quadruple your H2 point gain and unlocks 2 H4 upgrades",

            done() {
                return player.h4.points.gte(100)
            },
        },
     },
     upgrades: {
        11: {
            title: "wowy 0",
            description: "x2 H point gain",
            cost: new Decimal(1),
            unlocked() { return hasMilestone("h4", 0) },
            effect() { return new Decimal(2) },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        12: {
            title: "wowy 1",
            description: "x2 H2 point gain",
            cost: new Decimal(1),
            unlocked() { return hasMilestone("h4", 0) },
            effect() { return new Decimal(2) },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        13: {
            title: "wowy 2",
            description: "x2 H3 point gain",
            cost: new Decimal(1),
            unlocked() { return hasMilestone("h4", 0) },
            effect() { return new Decimal(2) },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        14: {
            title: "self-made boost but with H4",
            description: "x2 H4 point gain",
            cost: new Decimal(1),
            unlocked() { return hasMilestone("h4", 0) },
            effect() { return new Decimal(2) },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        15: {
            title: "real infinite hydrogen",
            description: "^3 H point gain",
            cost: new Decimal(150),
            unlocked() { return hasMilestone("h4", 2) },
            effect() {return player.points.exp(3)}
        },
        16: {
            title: "going to an end",
            description: "^2 H point gain",
            cost: new Decimal (25000),
            unlocked() { return hasUpgrade("h4", 15) },
            effect() {return player.points.exp(2)}
        },
     },
     layerShown() {
        return hasMilestone("h3", 7) || player.h4.points.gte(1)
     },

     onPrestige() {
        player.h4.unlocked = true
     },
     branches: ["h3"],
})
addLayer("loop", {
    name: "Loop",
    symbol: "L",
    row: 3,
    position: 1,

    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    layerShown() {
        return hasUpgrade("h4", 16) || player.loops.gte(1)
    },

    color() {
    return `hsl(${(Date.now() / 50) % 360}, 100%, 50%)`
},

    resource: "Loop points",

    baseResource: "H4 points",
    baseAmount() { return player.h4.points },

    requires() {
    let reqs = [
        new Decimal("2.5e7"),   
        new Decimal("1e2e6"),  
    ]

    let loops = player.loop.points

    if (loops.gte(reqs.length))
        return new Decimal("1e99999")

    return reqs[loops.toNumber()]
},

    type: "normal",
    exponent: 0.5,

    autoPrestige: true,

     gainMult() {
        let gain = new Decimal(1)
        if (hasUpgrade("loop", 11)) gain = gain.times(upgradeEffect("loop", 11))
        return gain
     },

     upgrades: {
        11: {
            title: "loop boost",
            description: "x10 H point gain",
            cost: new Decimal(1),
            effect() { return new Decimal(10) },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
     },

      onPrestige() {
        player.loop.unlocked = true
        player.loops = player.loops.add(1)
     },
})
