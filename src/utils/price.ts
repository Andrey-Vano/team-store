export const getDiscountedPrice = (
  price: number,
  discountPercentage: number,
): number => Math.round(price * (100 - discountPercentage)) / 100;
