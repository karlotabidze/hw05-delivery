// delivery.js - ითვლის შეკვეთის მიტანის საფასურს და ერთ წინადადებად ბეჭდავს შედეგს.
// წესები: მიტანა უფასოა წევრებისთვის ან 50 ლარის და მეტი შეკვეთისთვის; სხვა შემთხვევაში ღირს 3 ლარი პლუს 0.5 ლარი ყოველ კილომეტრზე.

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
