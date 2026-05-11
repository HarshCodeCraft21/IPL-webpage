import { TeamMemberInfo } from "../API/TeamInfo.js";

const searchInput = document.querySelector(".searchInput");
const wrapper = document.querySelector(".wrraper");

function showDisplay(players) {
  if (players.length === 0) {
    wrapper.innerHTML = `
      <h2 class="not-found">
        No Player Found
      </h2>
    `;
    return;
  }

  wrapper.innerHTML = players
    .map(
      (player) => `
        <div class="card">

          <div class="card-top">
            <img 
              src="${player.image}" 
              alt="${player.name}" 
            />
          </div>

          <div class="card-body">

            <div class="player-name">
              ${player.name}
            </div>

            <div class="team">
              ${player.team}
            </div>

            <div class="info">
              <span class="label">Role</span>
              <span class="value">${player.role}</span>
            </div>

            <div class="info">
              <span class="label">Country</span>
              <span class="value">${player.country}</span>
            </div>

            <div class="info">
              <span class="label">Age</span>
              <span class="value">${player.age}</span>
            </div>

          </div>
        </div>
      `
    )
    .join("");
}

function searchPlayerInfo() {
  const searchValue = searchInput.value.toLowerCase().trim();

  /* EMPTY INPUT => HIDE ALL CARDS */
  if (searchValue === "") {
    wrapper.innerHTML = "";
    return;
  }

  const result = TeamMemberInfo.filter((player) =>
    player.name.toLowerCase().includes(searchValue)
  );

  showDisplay(result);
}

searchInput.addEventListener("input", searchPlayerInfo);