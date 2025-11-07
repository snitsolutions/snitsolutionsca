import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import logo from "@/assets/logo.png";
import heroBg from "@/assets/hero-bg.jpg";
import { Menu, ShoppingBag, Instagram, Send, Facebook } from "lucide-react";

const categories = [
  { 
    id: 'men', 
    title: 'Men', 
    subtitle: 'Casual & Formal', 
    image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=80' 
  },
  { 
    id: 'women', 
    title: 'Women', 
    subtitle: 'Trendy & Chic', 
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' 
  },
  { 
    id: 'kids', 
    title: 'Kids', 
    subtitle: 'Comfort & Fun', 
    image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=800&q=80' 
  },
  { 
    id: 'accessories', 
    title: 'Accessories', 
    subtitle: 'Complete the look', 
    image: 'https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?w=800&q=80' 
  },
];

const products = [
  { id: 1, name: 'Classic Cotton Tee', price: 799, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80' },
  { id: 2, name: 'Summer Dress', price: 1499, img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80' },
  { id: 3, name: 'Denim Jacket', price: 2499, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80' },
  { id: 4, name: 'Sneaker X', price: 3999, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80' },
  { id: 5, name: 'Casual Shirt', price: 999, img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80' },
  { id: 6, name: 'Midi Skirt', price: 1299, img: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80' },
  { id: 7, name: 'Bomber Jacket', price: 2999, img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80' },
  { id: 8, name: 'Leather Bag', price: 1899, img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=80' },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img src={logo} alt="SNCollection" className="h-10 w-10" />
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-foreground">SNCollection</h1>
                <p className="text-xs text-muted-foreground">Curated styles. Everyday prices.</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <a href="#categories" className="text-foreground hover:text-primary transition-colors">Categories</a>
              <a href="#featured" className="text-foreground hover:text-primary transition-colors">Featured</a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors">About</a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors">Contact</a>
            </nav>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <ShoppingBag className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="max-w-2xl">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              SNCollection — <br className="hidden sm:block" />Wear Your Story
            </h2>
            <p className="text-lg sm:text-xl text-gray-100 mb-8 max-w-xl">
              Modern designs inspired by street style and runway minimalism. New drops every season.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
                <a href="#featured">Shop Featured</a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur border-white text-white hover:bg-white/20">
                <a href="#about">Learn More</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Shop by category</h3>
            <p className="text-muted-foreground">Explore our top categories — curated from the latest trends.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map(cat => (
              <Card key={cat.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={cat.image} 
                    alt={cat.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h4 className="text-white font-bold text-xl mb-1">{cat.title}</h4>
                    <p className="text-gray-200 text-sm">{cat.subtitle}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured" className="py-16 sm:py-20 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Featured products</h3>
              <p className="text-muted-foreground">Handpicked pieces you'll love.</p>
            </div>
            <Button variant="outline" className="hidden md:flex">View all</Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map(product => (
              <Card key={product.id} className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300">
                <div className="relative h-48 sm:h-56 overflow-hidden bg-muted">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                </div>
                <CardContent className="p-4">
                  <h4 className="font-medium text-foreground mb-2 text-sm sm:text-base">{product.name}</h4>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-primary text-base sm:text-lg">₹{product.price}</span>
                    <Button size="sm" variant="outline" className="text-xs">Add to bag</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">About SNCollection</h3>
              <p className="text-muted-foreground text-lg mb-6">
                SNCollection started with a simple idea: great clothes should be approachable. We blend contemporary silhouettes with comfortable fabrics and offer regular drops so your wardrobe stays fresh.
              </p>
              <ul className="space-y-3 text-foreground">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Ethically sourced materials</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Updated collections every season</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Free shipping over ₹2,499</span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80" 
                alt="about SNCollection" 
                className="w-full h-[400px] object-cover" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-foreground text-background py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logo} alt="SNCollection" className="h-10 w-10 invert" />
                <h4 className="font-bold text-xl">SNCollection</h4>
              </div>
              <p className="text-background/70">Streetwear & essentials shipped across India.</p>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4 text-lg">Contact</h5>
              <p className="text-background/70 mb-2">Email: hello@sncollection.in</p>
              <p className="text-background/70">Phone: +91 98765 43210</p>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4 text-lg">Follow Us</h5>
              <div className="flex gap-3">
                <Button 
                  size="icon" 
                  variant="outline" 
                  className="bg-background/10 border-background/20 hover:bg-background/20 text-background"
                >
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button 
                  size="icon" 
                  variant="outline" 
                  className="bg-background/10 border-background/20 hover:bg-background/20 text-background"
                >
                  <Send className="h-5 w-5" />
                </Button>
                <Button 
                  size="icon" 
                  variant="outline" 
                  className="bg-background/10 border-background/20 hover:bg-background/20 text-background"
                >
                  <Facebook className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-background/20 pt-8 text-center text-background/60 text-sm">
            © {new Date().getFullYear()} SNCollection — All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
