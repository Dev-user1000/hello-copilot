const num1 = parseFloat(process.argv[2]);
const operator = process.argv[3];
const num2 = parseFloat(process.argv[4]);

if (isNaN(num1) || isNaN(num2) || !operator) {
  console.log("使い方: node calc.js <数値1> <演算子> <数値2>");
  console.log("演算子: + - * /");
  process.exit(1);
}

let result;

switch (operator) {
  case "+":
    result = num1 + num2;
    break;
  case "-":
    result = num1 - num2;
    break;
  case "*":
    result = num1 * num2;
    break;
  case "/":
    if (num2 === 0) {
      console.log("エラー: ゼロで割ることはできません");
      process.exit(1);
    }
    result = num1 / num2;
    break;
  default:
    console.log(`エラー: 無効な演算子です (${operator})`);
    console.log("演算子: + - * /");
    process.exit(1);
}

console.log(`${num1} ${operator} ${num2} = ${result}`);
