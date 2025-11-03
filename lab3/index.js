const d = document.getElementById("result");
let arr = [];
const updateDisplay = (result) => {
  if (d.innerHTML === "0" && result !== ".") {
    d.innerHTML = result;
  } else {
    d.innerHTML += result;
  }
};
let i = -1;
const displayNumber = (number) => {
  updateDisplay(number);
  if (number === "+" || number === "-" || number === "/" || number === "x") {
    arr.push(number);
    i++;
  } else if (
    i >= 0 &&
    arr[i] != "+" &&
    arr[i] != "-" &&
    arr[i] != "/" &&
    arr[i] != "x"
  ) {
    console.log(i);
    console.log(arr[i]);
    let o = arr[i] + "" + number;
    console.log(o);
    arr[i] = o;
  } else {
    let n = number;
    if (number === ".") {
      n = "0.";
    }
    arr.push("" + n);
    i++;
  }
  console.log(arr, i);
};

const reset = () => {
  d.innerHTML = 0;
  arr.length = 0;

  i = -1;
};

const compute = () => {
  let sum = Number(arr[0]);

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === "+") {
      sum += Number(arr[i + 1]);
      i++;
      continue;
    } else if (arr[i] === "-") {
      sum -= Number(arr[i + 1]);
      i++;
      continue;
    } else if (arr[i] === "x") {
      sum *= Number(arr[i + 1]);
      i++;
      continue;
    } else if (arr[i] === "/") {
      sum /= Number(arr[i + 1]);
      i++;
      continue;
    }
  }
  arr.length = 0;
  arr.push("" + sum);
  i = 0;
  d.innerHTML = sum;
};
