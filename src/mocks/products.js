export const products = Array.from({ length: 800 }, (_, i) => {
  const categories = ["books", "tech", "sports", "home"];
  const category = categories[i % categories.length];

  return {
    id: String(i + 1),
    name: `${category.toUpperCase()} Product ${i + 1}`,
    category,
    price: ((i % 200) + 19.99).toFixed(2),
  };
});
