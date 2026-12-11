export function slugify(text = '') {
  return String(text)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}

// /products/1/traditional-baladi-bread-oven  (the id stays exactly as the API expects it)
export function productPath(product) {
  const slug = slugify(product?.name)
  return slug ? `/products/${product.id}/${slug}` : `/products/${product.id}`
}
