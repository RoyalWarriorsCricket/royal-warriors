const players = document.querySelectorAll(".player-card");

players.forEach((player) => {

    player.addEventListener("click", () => {

        const name = player.querySelector("h3").textContent;
        const role = player.querySelector("p").textContent;

        let position = "ROYAL WARRIOR";
        let jersey = "Not assigned";

        if (player.classList.contains("captain")) {
            position = "TEAM CAPTAIN";
            jersey = "11";
        }

        if (player.classList.contains("vice-captain")) {
            position = "VICE-CAPTAIN";
        }

        alert(
            "ROYAL WARRIORS\n\n" +
            "PLAYER: " + name + "\n" +
            "POSITION: " + position + "\n" +
            "ROLE: " + role + "\n" +
            "JERSEY: " + jersey
        );

    });

});