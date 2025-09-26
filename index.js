let num = 153;
let str = num.toString();
let sum = 0;

for (let i = 0; i < str.length; i++) {
  let digit = Number(str[i]);
  sum = sum + (digit * digit * digit);
}

if (sum === num) {
  console.log(num + " armstrong ədədidir");
} else {
  console.log(num + " armstrong ədəd deyil");
}



for (let i = 1; i <= 10; i++) {
  for (let j = 1; j <= 10; j++) {
    console.log(i + " x " + j + " = " + (i * j));
  }
}



let arr = [203, 19, 2, 13, 196, 86, 35, 77];
let max = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }
}

console.log("Ən böyük:", max);




let arr2 = [203, 19, 2, 13, 196, 86, 35, 77];
let eded = 19;
let found = false;

for (let i = 0; i < arr2.length; i++) {
  if (arr2[i] === eded) {
    found = true;
  }
}

if (found) {
  console.log(eded + " array-də var");
} else {
  console.log(eded + " array-də yoxdur");
}
