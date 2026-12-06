        let air = 0;
        let clickpower = 1;
        let airpersec = 0;

        function getAir() {
            air += clickpower;
            document.getElementById("airamount").textContent = air;
        }
        const fan = { 
            cost: 20,
            base: 0.1, 
            tier: 1,
            count: 0,
            costElementId: "fan-cost",
            countElementId: "fan-count",
            produceElementId: "fanproduce"
        };
        const purifier = {
            cost: 100,
            base: 1,
            tier: 1,
            count: 0,
            costElementId: "purifier-cost",
            countElementId: "purifier-count",
            produceElementId: "purifierproduce"
        };
        const tree = {
            cost: 1000,
            base: 15,
            tier: 1,
            count: 0,
            costElementId: "tree-cost",
            countElementId: "tree-count",
            produceElementId: "treeproduce"
        };
        const greenhouse = {
            cost: 5000,
            base: 100,
            tier: 1,
            count: 0,
            costElementId: "greenhouse-cost",
            countElementId: "greenhouse-count",
            produceElementId: "greenhouseproduce"
        };
        const fanUpgrade = {
        cost: 100,
        tier: 1,
        target: fan,
        button: document.getElementById("fanupgradebutton"),
        costElementId: "fan-upgrade-cost",
        tierElementId: "fan-tier"
        };

        const purifierUpgrade = {
        cost: 500,
        tier: 1,
        target: purifier,
        button: document.getElementById("purifierupgradebutton"),
        costElementId: "purifier-upgrade-cost",
        tierElementId: "purifier-tier"
        };

        const treeUpgrade = {
        cost: 5000,
        tier: 1,
        target: tree,
        button: document.getElementById("treeupgradebutton"),
        costElementId: "tree-upgrade-cost",
        tierElementId: "tree-tier"
        };

        const greenhouseUpgrade = {
        cost: 25000,
        tier: 1,
        target: greenhouse,
        button: document.getElementById("greenhouseupgradebutton"),
        costElementId: "greenhouse-upgrade-cost",
        tierElementId: "greenhouse-tier"
        };
        function buyUpgrade(upgrade) {
            if (air >= upgrade.cost) {
                air -= upgrade.cost;
            upgrade.tier++;
            upgrade.target.tier = upgrade.tier;
            upgrade.cost = Math.ceil(upgrade.cost * 1.5);
            calculateAirPerSec();
            document.getElementById("airamount").textContent = formatNumber(air);
            document.getElementById(upgrade.costElementId).textContent = formatNumber(upgrade.cost);
            document.getElementById(upgrade.tierElementId).textContent = upgrade.tier;
            updateButtonStates();
            }
        }

        function buyBuilding(building) {
            if (air >= building.cost) {
                air -= building.cost;
                building.count++;
                calculateAirPerSec();
                document.getElementById("airamount").textContent = formatNumber(air);
                document.getElementById("airpersec").textContent = formatNumber(airpersec);
                building.cost *= 1.15;
                building.cost = Math.ceil(building.cost);
                document.getElementById(building.costElementId).textContent = formatNumber(building.cost);
                document.getElementById(building.countElementId).textContent = formatNumber(building.count);
                
            }
        }
        function calculateAirPerSec() {
            airpersec =
                (fan.base * fan.tier * fan.count) +
                (purifier.base * purifier.tier * purifier.count) +
                (tree.base * tree.tier * tree.count) +
                (greenhouse.base * greenhouse.tier * greenhouse.count);
            document.getElementById("airpersec").textContent = formatNumber(airpersec);
            document.getElementById("fanproduce").textContent = formatNumber(fan.base * fan.tier);
            document.getElementById("purifierproduce").textContent = formatNumber(purifier.base * purifier.tier);
            document.getElementById("treeproduce").textContent = formatNumber(tree.base * tree.tier);
            document.getElementById("greenhouseproduce").textContent = formatNumber(greenhouse.base * greenhouse.tier);
        }
function airpersecloop() {
    air += airpersec;
    air = Number(air.toFixed(1));
    document.getElementById("airamount").textContent = formatNumber(air);
    updateButtonStates();
    setTimeout(airpersecloop, 1000);
}
airpersecloop();
function formatNumber(num) {
    return Number(num.toFixed(1));
}
function updateButtonStates() {
    const fanButton = document.getElementById("fanbutton");
    fanButton.disabled = (air < fan.cost);
    const purifierButton = document.getElementById("purifierbutton");
    purifierButton.disabled = (air < purifier.cost);
    const treeButton = document.getElementById("treebutton");
    treeButton.disabled = (air < tree.cost);
    const greenhouseButton = document.getElementById("greenhousebutton");
    greenhouseButton.disabled = (air < greenhouse.cost);
    const fanUpgradeButton = document.getElementById("fanupgradebutton");
    fanUpgradeButton.disabled = (air < fanUpgrade.cost) || (fanUpgrade.tier > 9);
    const purifierUpgradeButton = document.getElementById("purifierupgradebutton");
    purifierUpgradeButton.disabled = (air < purifierUpgrade.cost) || (purifierUpgrade.tier > 9);
    const treeUpgradeButton = document.getElementById("treeupgradebutton");
    treeUpgradeButton.disabled = (air < treeUpgrade.cost) || (treeUpgrade.tier > 9);
    const greenhouseUpgradeButton = document.getElementById("greenhouseupgradebutton");
    greenhouseUpgradeButton.disabled = (air < greenhouseUpgrade.cost) || (greenhouseUpgrade.tier > 9);
}
