const CURRENCY_SYMBOLS = {
  PKR: 'Rs ',
};

export function formatPrice(amount, currency = 'PKR') {
  const symbol = CURRENCY_SYMBOLS[currency] ?? '';

  return `${symbol}${Math.round(amount).toLocaleString('en-US')}`;
}