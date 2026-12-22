// delivery.js - delivery calculator
// Rules: Delivery for members and orders over 50GEL are free
// In other cases delivery fee is 3 GEL plus 0.5GEL on every kilometer

// data
const orderTotal = 52;
const distanceKm = 6;
const isMember = false;
var fee = 0;

// calculation
if (isMember || orderTotal > 50) {
    fee = 0;
} else { fee = 3 + 0.5 * distanceKm

}
// decision
if ( fee === 0 ){
    console.log("Delivery is free")
} else {
    console.log ("Delivery is not free")
}

// result
fee > 0 ? console.log(`Customer needs to pay ${fee} GEL`) : console.log("Delivery fee is Null")
