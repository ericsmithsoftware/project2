const X = "X";
const O = "O";
let turn;
let gameMatrix;
let timer;
let timeInSeconds = 0;

function getTimer() {
  return document.getElementById('timer');
}

function getGameboard() {
  return document.getElementById('game_board');
}

function getPlayerTurnLabel() {
  return document.getElementById('player_turn');
}

function resetTimer() {
  clearInterval(timer);
  timeInSeconds = 0;
  getTimer().textContent =  'Time: 00:00';
}

function padTimer(value){
  let val = value + '';
  if (2 > val.length) {
    return '0' + val;
  }
  return val;
}

function incrementTimer(){
  ++timeInSeconds;
  let min = parseInt(timeInSeconds/60);
  let sec = parseInt(timeInSeconds%60);
  getTimer().textContent =  'Time: ' + padTimer(min) + ':' +padTimer(sec);
}

function startTimer() {
  let timerElement = getTimer();
  timerElement.textContent =  'Time: 00:00';
  timer = setInterval(incrementTimer , 1000);
}

function createRowAndGiveId(table, i) {
  let row = table.insertRow();
  row.id = 'row'+i;
  return row;
}

function createColumnWithIdAndOnclickAction(row, i, j) {
  let col = row.insertCell();
  col.id = row.id + '_col'+j;
  return col;
}

function updatePlayerTurnLabel() {
  var turn_label = getPlayerTurnLabel();
  turn_label.innerHTML = "It is " + turn +"'s turn";
  turn_label.style.visibility = 'visible';
}

function disablePlayerTurnLabel() {
  var turn_label = getPlayerTurnLabel();
  turn_label.innerHTML = '';
  turn_label.style.visibility = 'hidden';
}

function toggleTurn() {
  if(X === turn){
    turn = O;
  } else if (O === turn){
    turn = X;
  }
  updatePlayerTurnLabel();
}

function checkForWin(val1, val2, val3) {
  if((val1 != null && val2 != null && val3 != null) &&
    (val1 === val2 && val2 === val3 && val3 === turn)){
      return true;
    }
  return false;
}

function didPlayerWin(row, col) {
  let rowWin = checkForWin(gameMatrix[row][0], gameMatrix[row][1], gameMatrix[row][2]);

  if(rowWin){
    return true;
  }

  let colWin = checkForWin(gameMatrix[0][col], gameMatrix[1][col], gameMatrix[2][col]);
  if(colWin){
    return true;
  }

  let horizDownWin = checkForWin(gameMatrix[0][0], gameMatrix[1][1], gameMatrix[2][2]);
  if(horizDownWin){
    return true;
  }

  let horizUpWin = checkForWin(gameMatrix[0][2], gameMatrix[1][1], gameMatrix[2][0]);
  if(horizUpWin){
    return true;
  }

  return false;
}

function disablePiecePlacement() {
  let table = getGameboard();
   for(let i = 0; i < 3; i++) {
     for(let j = 0; j < 3; j++) {
       getGameboard().rows[i].cells[j].onclick = null;
     }
   }
}

function handleGameWon() {
  clearInterval(timer);
  disablePiecePlacement();
  disablePlayerTurnLabel();
  var startButton = document.getElementById('start_game');
  startButton.style.visibility = 'hidden';
  var playAgainButton = document.getElementById('play_again');
  playAgainButton.style.visibility = 'visible';

  playAgainButton.onclick = function() {
    resetTimer();
    playAgainButton.style.visibility = 'hidden';
    startButton.style.visibility = 'visible';
    getGameboard().deleteRow(0);
    getGameboard().deleteRow(0);
    getGameboard().deleteRow(0);
    startGame();
  }
}

function placePiece(col) {
  col.textContent = turn;

  let x = col.id.substring(3,4);
  let y = col.id.substring(8,9);
  gameMatrix[x][y] = turn;

  if(didPlayerWin(x, y) === false) {
    toggleTurn();
  } else {
    handleGameWon();
  }
}

function spaceIsUnoccupied(col) {
  return col.textContent === '';
}

function createGameboard() {
  let table = getGameboard();
   for(let i = 0; i < 3; i++) {
    let row = createRowAndGiveId(table, i);
    for(let j = 0; j < 3; j++) {
      let col = createColumnWithIdAndOnclickAction(row, i, j);
      col.onclick = function() {
        if((spaceIsUnoccupied(col))){
          placePiece(col);
        }
      }
    }
  }
  table.style.visibility = 'visible';
}

function clearGameboard() {
  let table = getGameboard();
  for(let i = 0; i < table.rows.length; i++) {
    for(let j = 0; j < table.rows[i].cells.length; j++) {
      table.rows[i].cells[j].innerHTML = '';
    }
  }
}

function getRandomStartingTurn() {
  let random = Math.floor(Math.random() * 2);
  if(random < 1){
    return O;
  }
  return X;
}

function initGameMatrix() {
  gameMatrix = new Array(3);
  for (let i = 0; i < gameMatrix.length; i++) {
    gameMatrix[i] = new Array(3);
  }
}

function createOrResetGameboard() {
  if(getGameboard().rows.length === 0){
    startTimer();
    createGameboard();
  } else{
    resetTimer();
    startTimer();
    clearGameboard();
  }
}

function initTurn() {
  turn = getRandomStartingTurn();
  updatePlayerTurnLabel();
}

function playGame() {
  var playerVsPlayer = document.getElementById('pvp');
  var playerVsCpu = document.getElementById('pvc');

  if(playerVsPlayer.checked){
    //startPlayerVsPlayer();
    console.log('Starting PVP game');
  } else if(playerVsCpu.checked){
    //startPlayerVsCpu();
    console.log('Starting PVC game');
  }
}

function startGame() {
  initGameMatrix();
  createOrResetGameboard();
  initTurn();
  playGame();
}

window.addEventListener('load', function() {
  document.getElementById('start_game').addEventListener('click', startGame);
});
