const name = process.argv[2] || "ゲスト";
const age = process.argv[3] || "??";

const hour = new Date().getHours();
let greeting;

if (hour >= 6 && hour < 12) {
  greeting = "おはよう";
} else if (hour >= 12 && hour < 18) {
  greeting = "こんにちは";
} else if (hour >= 18 && hour < 24) {
  greeting = "こんばんは";
} else {
  greeting = "お疲れ様です";
}
console.log(`${greeting}、${name}さん。今年${age}歳ですね！`);