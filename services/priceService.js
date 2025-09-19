
function getRandomPrice(stockSymbol) {
    return (Math.random() * (3500 - 1000) + 1000).toFixed(2); 
  }
  
  module.exports = { getRandomPrice };
  