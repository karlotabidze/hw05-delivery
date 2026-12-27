// delivery.js - calculates the delivery fee for an order and prints it in one sentence.
// Rules: delivery is free for members or for orders of 50 GEL or more; otherwise it costs 3 GEL plus 0.5 GEL per km.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const perKmFee = 0.5;
const standardFee = baseFee + distanceKm * perKmFee;

// decision
let deliveryFee;
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = standardFee;
}
const totalToPay = orderTotal + deliveryFee;

// result
let deliveryText;
if (deliveryFee === 0) {
  deliveryText = "delivery is free";
} else {
  deliveryText = `delivery costs ${deliveryFee} GEL`;
}
console.log(`Order of ${orderTotal} GEL, ${distanceKm} km away: ${deliveryText}, total to pay is ${totalToPay} GEL.`);
