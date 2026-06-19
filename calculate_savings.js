// Estimates monthly energy savings based on solar panel output and tariff rate

function calculateSavings(panelOutputKwh, tariffRatePerKwh) {
  return panelOutputKwh * tariffRatePerKwh;
}

const panelOutput = 350;    // kWh per month
const tariffRate = 0.28;    // £ per kWh

const savings = calculateSavings(panelOutput, tariffRate);
console.log(`Estimated monthly savings: £${savings.toFixed(2)}`);
