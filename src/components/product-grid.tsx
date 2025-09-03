import { ProductCard } from "@/components/product-card"
const products = [
  {
    id: 1,
    name: "T-shirt Premium",
    price: 29.99,
    image: "/premium-white-t-shirt.png",
    category: "Vêtements",
  },
  {
    id: 2,
    name: "Sneakers Confort",
    price: 89.99,
    image: "/comfortable-white-sneakers.jpg",
    category: "Chaussures",
  },
  {
    id: 3,
    name: "Sac à Main Élégant",
    price: 149.99,
    image: "/elegant-leather-handbag.jpg",
    category: "Accessoires",
  },
  {
    id: 4,
    name: "Montre Classique",
    price: 199.99,
    image: "/classic-minimalist-watch.jpg",
    category: "Accessoires",
  },
  {
    id: 5,
    name: "Jeans Slim",
    price: 79.99,
    image: "/dark-blue-slim-jeans.png",
    category: "Vêtements",
  },
  {
    id: 6,
    name: "Veste en Cuir",
    price: 299.99,
    image: "/black-leather-jacket.png",
    category: "Vêtements",
  },
]

export function ProductGrid() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Nos Produits Phares</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Découvrez notre sélection de produits tendance, choisis pour leur qualité et leur style unique.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
