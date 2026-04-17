export const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(Number(amount || 0));

export const titleCase = (value) =>
    value
        ?.replace(/[-_]/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase()) ?? '';
