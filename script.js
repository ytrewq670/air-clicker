        let air = 0;
        let clickpower = 1;
        let airpersec = 0;
        let upgrade0cost = 10;

        function getAir() {
            air += clickpower;
            document.getElementById("airamount").textContent = air;
        }
        const fan = { 
            cost: 20,
            base: 0.1, 
            multiplier: 1, 
            count: 0,
            costElementId: "fan-cost",
            countElementId: "fan-count"
        };
        const purifier = {
            cost: 100,
            base: 1,
            multiplier: 1,
            count: 0,
            costElementId: "purifier-cost",
            countElementId: "purifier-count"
        };
        const tree = {
            cost: 1000,
            base: 15,
            multiplier: 1,
            count: 0,
            costElementId: "tree-cost",
            countElementId: "tree-count"
        };
        const greenhouse = {
            cost: 5000,
            base: 100,
            multiplier: 1,
            count: 0,
            costElementId: "greenhouse-cost",
            countElementId: "greenhouse-count"
        };
        function buyBuilding(building) {
            if (air >= building.cost) {
                air -= building.cost;
                building.count++;
                airpersec += building.base * building.multiplier;
                document.getElementById("airamount").textContent = formatAir(air);
                document.getElementById("airpersec").textContent = formatAir(airpersec);
                building.cost *= 1.15;
                building.cost = Math.ceil(building.cost);
                document.getElementById(building.costElementId).textContent = building.cost;
                document.getElementById(building.countElementId).textContent = building.count;
            }
        }
function airpersecloop() {
    air += airpersec;
    air = Number(air.toFixed(1));
    document.getElementById("airamount").textContent = formatAir(air);
    updateButtonStates();
    setTimeout(airpersecloop, 1000);
}
airpersecloop();
function formatAir(num) {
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
}
