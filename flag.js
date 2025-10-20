let onoo1 = document.getElementById("score1");
let onoo2 = document.getElementById("score2");
let bag1 = document.getElementById("team1");
let bag2 = document.getElementById("team2");
let winner = document.getElementById("winner");
let score1 = 0;
let score2 = 0;
let over = false;

function clickTeam1() {
  if (over) return;
  score1 += 1;
  onoo1.innerHTML = score1;
  bag1.style.width = (Number(bag1.style.width.split("%")[0]) || 50) + 3 + "%";
  Winner();
}

function clickTeam2() {
  if (over) return;
  score2 += 1;
  onoo2.innerHTML = score2;
  bag2.style.width = (Number(bag2.style.width.split("%")[0]) || 50) + 3 + "%";
  Winner();
}

function Winner() {
  if (score1 >= 20 && score1 - score2 >= 10) {
    over = true;
    alert("TEAM 1 WINS");
  } else if (score2 >= 20 && score2 - score1 >= 10) {
    over = true;
    alert("TEAM 2 WINS");
  }
}

function reset() {
  over = false;
  score1 = 0;
  score2 = 0;
  onoo1.innerHTML = "0";
  onoo2.innerHTML = "0";
  team1.style.width = "50%";
  team2.style.width = "50%";
}
document.addEventListener("keydown", (a) => {
  if (a.key === "s") {
    clickTeam1();
  } else if (a.key === "j") {
    clickTeam2();
  }
});
