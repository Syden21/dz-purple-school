function convertMoney(amount, moneyCurrency, targetCurrency) {
  const rates = {
    руб: 1,
    "₽": 1,
    RUB: 1,
    $: 90,
    USD: 90,
    "€": 100,
    EUR: 100,
  };
  const convertFrom = rates[moneyCurrency];
  const convertTo = rates[targetCurrency];

  if (convertFrom === undefined || convertTo === undefined) {
    return null;
  }

  const inRubles = amount * convertFrom;
  return Math.round((inRubles / convertTo) * 100) / 100;
}
