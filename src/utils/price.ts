export const getDiscountedPrice = (
  price: number,
  discountPercentage: number,
): number => Math.round(price * (100 - discountPercentage)) / 100;

export const formatPrice = (price: number): string => `$${price.toFixed(2)}`;
