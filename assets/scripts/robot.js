const robot = document.getElementById("robot");

let robotX = 0;
let robotY = 0;

function updateRobot() {

  robot.style.left = robotX * 60 + "px";
  robot.style.top = robotY * 60 + "px";

}

function logRobot(msg){

  document.getElementById("robotConsole").innerHTML += `
    <div>> ${msg}</div>
  `;

}

function move(){

  robotX++;

  if(robotX > 5){
    robotX = 5;
  }

  updateRobot();

  logRobot("Robot moveu");

}

function right(){

  robotY++;

  if(robotY > 5){
    robotY = 5;
  }

  updateRobot();

  logRobot("Robot desceu");

}

function resetRobot(){

  robotX = 0;
  robotY = 0;

  updateRobot();

  document.getElementById("robotConsole").innerHTML =
  "Console reiniciado...";

}

async function runRobotCode(){

  resetRobot();

  const code =
  document.getElementById("robotCode")
  .value
  .split("\n");

  for(let line of code){

    await new Promise(resolve => setTimeout(resolve, 700));

    if(line.includes("move()")){

      move();

    }

    if(line.includes("right()")){

      right();

    }

  }

  if(robotX === 5 && robotY === 5){

    logRobot("MISSÃO COMPLETA 🚀");

  }

}