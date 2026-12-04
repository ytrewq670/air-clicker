       let air = 0;
        let clickpower = 1;
        let airpersec = 0;
        let clickpowerupgradecost = 50; 
        let airpersecupgradecost = 10;

        function getAir() {
            air += clickpower;
            document.getElementById("airamount").textContent = air;
        }


        function upgradeairpersec() {
             if (air >= airpersecupgradecost) {
                air -= airpersecupgradecost;
                airpersec++;
                document.getElementById("airamount").textContent = air;
                document.getElementById("airpersec").textContent = airpersec;
                airpersecupgradecost *= 1.5;
                airpersecupgradecost = Math.ceil(airpersecupgradecost);
                document.getElementById("airpersecupgradecost").textContent = airpersecupgradecost;
            }
        }

function airpersecloop() {
    air += airpersec;

    document.getElementById("airamount").textContent = air;

    setTimeout(airpersecloop, 1000);
}

airpersecloop();
    
        document.getElementById("clickButton").addEventListener("mouseenter", function() {
            this.style.transform = "scale(0.95)"; this.style.background = "#d0d0d0";
        });
        document.getElementById("clickButton").addEventListener("mouseleave", function() {
            this.style.transform = "scale(1)"; this.style.background = "#ffffff";
        });
        document.getElementById("clickButton").addEventListener("click", function() {this.style.scale
    = "0.90"; setTimeout(() => {this.style.scale = "0.95";}, 100);
        });
            document.getElementById("upgrade1").addEventListener("mouseenter", function() {
             this.style.background = "#d0d0d0";
        });
        document.getElementById("upgrade1").addEventListener("mouseleave", function() {
             this.style.background = "#ffffff";
        });
