let matrixSize = 10;
function matrix(n) {
  let res = [];
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j < n; j++) {
      row.push(i + '' + j);
    }
    res.push(row);
  }
  return res;
}
console.log(matrix(matrixSize));

function matrixFormatter(matrix) {
  let res = [];
  let n = matrix.length;
  for (let i = 0; i < n; i++) {
    let row = '';
    for (let j = 0; j < n; j++) {
      row += ' ' + matrix[i][j];
    }
    res += row + '\n';
  }
  return res;
}
console.log(matrixFormatter(matrix(matrixSize)));

let showMatrix = document.getElementById('showMatrix');
showMatrix.innerHTML = matrixFormatter(matrix(matrixSize));
{
  let mdata = matrix(matrixSize);
  let x = 0;
  let y = 0;
  let lastpositionX = 0;
  let lastpositionY = 0;
  let ball = '🔴';
  let ballX;
  let ballY;
  let snake = '🐍';
  let currentDirection = 'right';
  let count = 0;
  let score = document.getElementById('score');
  score.innerHTML = `score :` + count;

  document.getElementById('x').innerHTML = `y:` + y;
  document.getElementById('y').innerHTML = `x:` + x;
  mdata[y][x] = snake;

  function ballAtRandom() {
    ballY = Math.floor(Math.random() * matrixSize);
    ballX = Math.floor(Math.random() * matrixSize);

    mdata[ballY][ballX] = ball;
  }
  ballAtRandom();

  function render() {
    let matrixToString = matrixFormatter(mdata);
    showMatrix.innerHTML = matrixToString;

    document.getElementById('x').innerHTML = `y:` + y;
    document.getElementById('y').innerHTML = `x:` + x;
  }

  function handleMovement() {
    if (mdata[y][x] === ball) {
      console.log('snake touches the ball');
      mdata[y][x] = snake;
      lastpositionY = y;
      lastpositionX = x;

      ballAtRandom();
      count++;
      score.innerHTML = `score :` + count;
    } else {
      lastpositionY = y;
      lastpositionX = x;
      mdata[y][x] = snake;
    }
    render();
  }

  function rightMove() {
    {
      mdata[y][x] = [lastpositionY] + '' + [lastpositionX];
      x++;
      if (x >= matrixSize) {
        x = 0;
      }

      handleMovement();
    }
  }
  rightMove();

  function leftMove() {
    {
      mdata[y][x] = [lastpositionY] + '' + [lastpositionX];
      x--;
      if (x < 0) {
        x = matrixSize - 1;
      }

      handleMovement();
    }
  }
  leftMove();

  function upMove() {
    if (y > 0) {
      mdata[y][x] = [lastpositionY] + '' + [lastpositionX];
      y--;
      if (y < 0) {
        y = matrixSize - 1;
      }

      handleMovement();
    }
  }
  upMove();

  function downMove() {
    if (y < 9) {
      mdata[y][x] = [lastpositionY] + '' + [lastpositionX];
      y++;
      if (y >= matrixSize) {
        y = 0;
      }

      handleMovement();
    }
  }
  downMove();

  //Arrow key Event

  document.addEventListener('keydown', (e) => {
    console.log('key pressed', e.key);

    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        currentDirection = 'right';
        rightMove();
        break;

      case 'ArrowLeft':
        e.preventDefault();
        currentDirection = 'left';
        leftMove();
        break;

      case 'ArrowUp':
        e.preventDefault();
        currentDirection = 'up';
        upMove();
        break;

      case 'ArrowDown':
        e.preventDefault();
        currentDirection = 'down';
        downMove();
        break;
    }
  });
}
