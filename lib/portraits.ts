export const products = ["Brain", "Workers", "Vault"] as const;
export function plate(index: number, small = false) {
  return (
    "/portraits/" +
    products[index].toLowerCase() +
    (small ? "-small" : "") +
    ".webp"
  );
}
