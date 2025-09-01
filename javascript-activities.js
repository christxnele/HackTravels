
function logTrip(tripName, tripLen, costPerDay){
  console.log("Trip Name:", tripName);
  console.log("Total Cost:", tripLen * costPerDay);
}

/* Uncomment the line below to call the function. */
// logTrip("Thanksgiving in Japan", 1, 500);


let tripObject = {
    name: "Thanksgiving in Japan",
    tripLen: 1,
    costPerDay: 500,
};

/* EDIT TRIPOBJECT HERE: */
tripObject.tripLen = 3;
tripObject.costPerDay = 650;
tripObject.numTravelers = 4;
const days = tripObject.costPerDay

console.log(tripObject);
///////////////////////////

const tripObject1 = {
    name: "Christmas in Korea",
    tripLen: 4,
    costPerDay: 237,
    numTravellers: 3,
}

const tripObject2 = {
    name: "Christmas in Taiwan",
    tripLen: 5,
    costPerDay: 367,
    numTravellers: 6,
}
/* MAKE YOUR FUNCTION HERE */
function cheaperTrip(trip1, trip2){
  let trip1Cost = trip1.tripLen * trip1.costPerDay / trip1.numTravellers;
  let trip2Cost = trip2.tripLen * trip2.costPerDay / trip2.numTravellers;

  if (trip1Cost < trip2Cost){
    return trip1;
  }
  else {
    return trip2;
  }
}

///////////////////////////

/* Uncomment the below line to test out your function */
// console.log(cheaperTrip(tripObject1, tripObject2));


const destinations = [
    "Manila",
    "Shanghai",
    "Taipei",
    "Barcelona",
    "Munich",
    "New York",
]

/* MAKE YOUR FUNCTION HERE */
const isTripIncluded = (destinations, targetDestination) => {
  for (destination of destinations){
    if (destination === targetDestination){
      return true;
    }
  }
  return false;
}


/* 
    Uncomment the below line to test out your function.
*/
// console.log(isTripIncluded(destinations, "Honolulu"));




function getExchangeRate(fromCurrency, toCurrency) {
  // Simulated exchange rate data
  const exchangeRates = {
      'USD': { 'EUR': 0.84, 'JPY': 110.49 },
      'EUR': { 'USD': 1.19, 'JPY': 130.02 },
  };

  return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log(`Fetching ${fromCurrency} to ${toCurrency}`)
          // Check if the exchange rate exists for the given currencies
          if (exchangeRates[fromCurrency] && exchangeRates[fromCurrency][toCurrency]) {
              resolve(`1 ${fromCurrency} = ${exchangeRates[fromCurrency][toCurrency]} ${toCurrency}`);
          } else {
              reject(`Exchange rate not found for ${fromCurrency} to ${toCurrency}`);
          }
      }, 1500);  // Simulating a delay of 1.5 seconds
  });
}

/*
TODO:
Write an async function `fetchExchangeRate` that uses `await` 
to retrieve the exchange rate from the `getExchangeRate` function, 
and handles success and errors using .then/catch.
*/ 

// YOUR CODE HERE
async function fetchExchangeRate(currency1, currency2){
  let result = getExchangeRate(currency1, currency2);
  result.then((successMessage) => {
    console.log(successMessage);
  })
  .catch((errorMessage) => {
    console.log(errorMessage);
  });
}
// Example calls:
// fetchExchangeRate('USD', 'EUR');
fetchExchangeRate('USD', 'GBP')  // This should trigger an error
