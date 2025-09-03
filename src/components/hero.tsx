import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative bg-card py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-card-foreground mb-6 text-balance">
          Découvrez Notre Collection
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          Des produits de qualité sélectionnés avec soin pour vous offrir le meilleur de la mode et du lifestyle.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-lg px-8">
            Voir les Produits
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
            Nos Collections
          </Button>
        </div>
      </div>
    </section>
  )
}
