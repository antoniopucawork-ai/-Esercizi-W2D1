/* esercizio 1 */
{let num1 = 10;
let num2 = 5;

if (num1 > num2) {
  console.log("Il numero più grande è:", num1);
} else {
  console.log("Il numero più grande è:", num2);
}
}
/*esercizio 2 */

let num = 12;

if (num < 5) {
  console.log("Tiny");
} else if (num < 10) {
  console.log("Small");
} else if (num < 15) {
  console.log("Medium");
} else if (num < 20) {
  console.log("Large");
} else {
  console.log("Huge");
}
/*esercizio 3 */
for (let i = 0; i <= 10; i++) {
  if (i === 3 || i === 8) {
    continue;
  }

  console.log(i);
}
/*esercizio 4*/
for (let i = 0; i <= 15; i++) {
  if (i % 2 === 0) {
    console.log(i + " è pari");
  } else {
    console.log(i + " è dispari");
  }
}

/* esercizio 5 */
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

/* extra*/

let num1 = 5;
let num2 = 3;

if (
  num1 === 8 ||
  num2 === 8 ||
  num1 + num2 === 8 ||
  num1 - num2 === 8 ||
  num2 - num1 === 8
) {
  console.log(true);
} else {
  console.log(false);
}

/* extra2*/
let totalShoppingCart = 40;

let shippingCost;

if (totalShoppingCart > 50) {
  shippingCost = 0;
} else {
  shippingCost = 10;
}

let finalTotal = totalShoppingCart + shippingCost;

console.log("Totale finale:", finalTotal);

/*extra3*/
{let totalShoppingCart = 40;

let discountedTotal = totalShoppingCart * 0.8;

let shippingCost;

if (discountedTotal > 50) {
  shippingCost = 0;
} else {
  shippingCost = 10;
}

let finalTotal = discountedTotal + shippingCost;

console.log("Totale finale:", finalTotal);
}