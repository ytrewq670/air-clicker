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
            cost: 1500,
            base: 12,
            tier: 1,
            count: 0,
            costElementId: "tree-cost",
            countElementId: "tree-count",
            produceElementId: "treeproduce"
        };
        const greenhouse = {
            cost: 25000,
            base: 185,
            tier: 1,
            count: 0,
            costElementId: "greenhouse-cost",
            countElementId: "greenhouse-count",
            produceElementId: "greenhouseproduce"
        };
        const cloudmachine = {
            cost: 200000,
            base: 1240,
            tier: 1,
            count: 0,
            costElementId: "cloudmachine-cost",
            countElementId: "cloudmachine-count",
            produceElementId: "cloudmachineproduce"
        };
        const lab = {
            cost: 2500000,
            base: 13000,
            tier: 1,
            count: 0,
            costElementId: "lab-cost",
            countElementId: "lab-count",
            produceElementId: "labproduce"
        };
        const mattertransformer = {
            cost: 35000000,
            base: 140000,
            tier: 1,
            count: 0,
            costElementId: "mattertransformer-cost",
            countElementId: "mattertransformer-count",
            produceElementId: "mattertransformerproduce"
        };
        const exoplanet = {
            cost: 250000000,
            base: 750000,
            tier: 1,
            count: 0,
            costElementId: "exoplanet-cost",
            countElementId: "exoplanet-count",
            produceElementId: "exoplanetproduce"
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
        cost: 600,
        tier: 1,
        target: purifier,
        button: document.getElementById("purifierupgradebutton"),
        costElementId: "purifier-upgrade-cost",
        tierElementId: "purifier-tier"
        };

        const treeUpgrade = {
        cost: 7500,
        tier: 1,
        target: tree,
        button: document.getElementById("treeupgradebutton"),
        costElementId: "tree-upgrade-cost",
        tierElementId: "tree-tier"
        };

        const greenhouseUpgrade = {
        cost: 125000,
        tier: 1,
        target: greenhouse,
        button: document.getElementById("greenhouseupgradebutton"),
        costElementId: "greenhouse-upgrade-cost",
        tierElementId: "greenhouse-tier"
        };
        const cloudmachineUpgrade = {
        cost: 1000000,
        tier: 1,
        target: cloudmachine,
        button: document.getElementById("cloudmachineupgradebutton"),
        costElementId: "cloudmachine-upgrade-cost",
        tierElementId: "cloudmachine-tier"
        };
        const labUpgrade = {
        cost: 12500000,
        tier: 1,
        target: lab,
        button: document.getElementById("labupgradebutton"),
        costElementId: "lab-upgrade-cost",
        tierElementId: "lab-tier"
        };
        const mattertransformerUpgrade = {
        cost: 175000000,
        tier: 1,
        target: mattertransformer,
        button: document.getElementById("mattertransformerupgradebutton"),
        costElementId: "mattertransformer-upgrade-cost",
        tierElementId: "mattertransformer-tier"
        };
        const exoplanetUpgrade = {
        cost: 1250000000,
        tier: 1,
        target: exoplanet,
        button: document.getElementById("exoplanetupgradebutton"),
        costElementId: "exoplanet-upgrade-cost",
        tierElementId: "exoplanet-tier"
        };
        function buyUpgrade(upgrade) {
            if (air >= upgrade.cost) {
                air -= upgrade.cost;
            upgrade.tier++;
            upgrade.target.tier = upgrade.tier;
            upgrade.cost = Math.ceil(upgrade.cost * 5);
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
                console.log(buildingbought);
            }
        }
        function calculateAirPerSec() {
            airpersec =
                (fan.base * fan.tier * fan.count) +
                (purifier.base * purifier.tier * purifier.count) +
                (tree.base * tree.tier * tree.count) +
                (greenhouse.base * greenhouse.tier * greenhouse.count) +
                (cloudmachine.base * cloudmachine.tier * cloudmachine.count) +
                (lab.base * lab.tier * lab.count) +
                (mattertransformer.base * mattertransformer.tier * mattertransformer.count) +
                (exoplanet.base * exoplanet.tier * exoplanet.count);
            document.getElementById("airpersec").textContent = formatNumber(airpersec);
            document.getElementById("fanproduce").textContent = formatNumber(fan.base * fan.tier);
            document.getElementById("purifierproduce").textContent = formatNumber(purifier.base * purifier.tier);
            document.getElementById("treeproduce").textContent = formatNumber(tree.base * tree.tier);
            document.getElementById("greenhouseproduce").textContent = formatNumber(greenhouse.base * greenhouse.tier);
            document.getElementById("cloudmachineproduce").textContent = formatNumber(cloudmachine.base * cloudmachine.tier);
            document.getElementById("labproduce").textContent = formatNumber(lab.base * lab.tier);
            document.getElementById("mattertransformerproduce").textContent = formatNumber(mattertransformer.base * mattertransformer.tier);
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
    const cloudmachineButton = document.getElementById("cloudmachinebutton");
    cloudmachineButton.disabled = (air < cloudmachine.cost);
    const labButton = document.getElementById("labbutton");
    labButton.disabled = (air < lab.cost);
    const mattertransformerButton = document.getElementById("mattertransformerbutton");
    mattertransformerButton.disabled = (air < mattertransformer.cost);
    const exoplanetButton = document.getElementById("exoplanetbutton");
    exoplanetButton.disabled = (air < exoplanet.cost);
    const fanUpgradeButton = document.getElementById("fanupgradebutton");
    fanUpgradeButton.disabled = (air < fanUpgrade.cost) || (fanUpgrade.tier > 9);
    const purifierUpgradeButton = document.getElementById("purifierupgradebutton");
    purifierUpgradeButton.disabled = (air < purifierUpgrade.cost) || (purifierUpgrade.tier > 9);
    const treeUpgradeButton = document.getElementById("treeupgradebutton");
    treeUpgradeButton.disabled = (air < treeUpgrade.cost) || (treeUpgrade.tier > 9);
    const greenhouseUpgradeButton = document.getElementById("greenhouseupgradebutton");
    greenhouseUpgradeButton.disabled = (air < greenhouseUpgrade.cost) || (greenhouseUpgrade.tier > 9);
    const cloudmachineUpgradeButton = document.getElementById("cloudmachineupgradebutton");
    cloudmachineUpgradeButton.disabled = (air < cloudmachineUpgrade.cost) || (cloudmachineUpgrade.tier > 9);
    const labUpgradeButton = document.getElementById("labupgradebutton");
    labUpgradeButton.disabled = (air < labUpgrade.cost) || (labUpgrade.tier > 9);
    const mattertransformerUpgradeButton = document.getElementById("mattertransformerupgradebutton");
    mattertransformerUpgradeButton.disabled = (air < mattertransformerUpgrade.cost) || (mattertransformerUpgrade.tier > 9);
    const exoplanetUpgradeButton = document.getElementById("exoplanetupgradebutton");
    exoplanetUpgradeButton.disabled = (air < exoplanetUpgrade.cost) || (exoplanetUpgrade.tier > 9);
}
