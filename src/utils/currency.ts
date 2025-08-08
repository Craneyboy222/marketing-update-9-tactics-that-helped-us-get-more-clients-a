export function formatCurrency(amount: number, currencyCode: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode
  }).format(amount);
}

export function parseCurrency(value: string): number {
  const parsed = parseFloat(value.replace(/[^0-9.-]+/g, ''));
  if (isNaN(parsed)) {
    throw new Error('Invalid currency format');
  }
  return parsed;
}