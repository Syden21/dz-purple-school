let positionLat = 5;
let positionLong = 5;
let addressLat = 20;
let addressLong = 20;

let distance = Math.sqrt(
  (addressLat - positionLat) ** 2 + (addressLong - positionLong) ** 2,
);
console.log(distance);
