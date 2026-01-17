const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());


let items = [
  {
    id: 1,
    name: "Luxury Moisturizing Cream",
    description: "Hydrates skin deeply with natural extracts, perfect for daily use.",
    price: 49,
    image: "https://i.ibb.co.com/xSJ58cLC/night-moisturizing-cream-branded-blue-glass-jar-33099-1075.avif",
    category: "Skincare",
    rating: 4.8,
    reviews: 250,
    delivery: "2 Days Free Shipping",
    tag: "Best Seller"
  },
  {
    id: 2,
    name: "Revitalizing Face Serum",
    description: "Anti-aging serum with Vitamin C and Hyaluronic Acid for glowing skin.",
    price: 69,
    image: "https://i.ibb.co.com/jP1JGzHW/sirum.avif",
    category: "Skincare",
    rating: 4.7,
    reviews: 180,
    delivery: "3 Days Delivery",
    tag: "New Arrival"
  },
  {
    id: 3,
    name: "Matte Lipstick Set",
    description: "Long-lasting matte lipsticks in 5 vibrant shades for all occasions.",
    price: 29,
    image: "https://i.ibb.co.com/F4yPMdC5/lipstic.avif",
    category: "Makeup",
    rating: 4.6,
    reviews: 300,
    delivery: "1 Day Express Delivery",
    tag: "Best Seller"
  },
  {
    id: 4,
    name: "Nourishing Face Mask",
    description: "Rejuvenates and soothes tired skin with natural clay and essential oils.",
    price: 39,
    image: "https://i.ibb.co.com/Wp5p346Y/mask.avif",
    category: "Skincare",
    rating: 4.9,
    reviews: 150,
    delivery: "2 Days Free Shipping",
    tag: "Limited Edition"
  },
  {
    id: 5,
    name: "Highlighter & Blush Duo",
    description: "Shimmering highlighter and soft blush for radiant cheekbones.",
    price: 35,
    image: "https://i.ibb.co.com/nN5fCnHC/blush.avif",
    category: "Makeup",
    rating: 4.7,
    reviews: 200,
    delivery: "3 Days Delivery",
    tag: "Popular"
  },
  {
    id: 6,
    name: "Hydrating Lip Balm",
    description: "Moisturizes and protects lips with a natural tint.",
    price: 15,
    image: "https://i.ibb.co.com/LDtQMhfT/lipbam.avif",
    category: "Skincare",
    rating: 4.5,
    reviews: 500,
    delivery: "1 Day Express Delivery",
    tag: "New Arrival"
  },
  {
    id: 7,
    name: "Eyeliner & Mascara Combo",
    description: "Waterproof eyeliner and volumizing mascara for perfect eyes.",
    price: 45,
    image: "https://i.ibb.co.com/KpLd7Sr3/mahkara.avif",
    category: "Makeup",
    rating: 4.8,
    reviews: 220,
    delivery: "2 Days Free Shipping",
    tag: "Best Seller"
  },
  {
    id: 8,
    name: "Anti-Aging Night Cream",
    description: "Rich night cream to reduce fine lines and improve skin elasticity.",
    price: 75,
    image: "https://i.ibb.co.com/67b1Nhvx/anti-night-crem.avif",
    category: "Skincare",
    rating: 4.9,
    reviews: 180,
    delivery: "2 Days Free Shipping",
    tag: "Limited Edition"
  },
  {
    id: 9,
    name: "Setting Powder",
    description: "Translucent powder that sets makeup and controls shine all day.",
    price: 25,
    image: "https://i.ibb.co.com/MxKpNbCC/settings.avif",
    category: "Makeup",
    rating: 4.6,
    reviews: 160,
    delivery: "3 Days Delivery",
    tag: "Popular"
  },
  {
    id: 10,
    name: "Vitamin C Brightening Serum",
    description: "Boosts skin radiance and evens skin tone naturally.",
    price: 55,
    image: "https://i.ibb.co.com/Qvz5pJGK/sirum-bc.avif",
    category: "Skincare",
    rating: 4.8,
    reviews: 210,
    delivery: "2 Days Free Shipping",
    tag: "Best Seller"
  },
  {
    id: 11,
    name: "Collagen Eye Cream",
    description: "Reduces puffiness and dark circles, keeping eyes refreshed.",
    price: 40,
    image: "https://i.ibb.co.com/d0Vm6m0G/eye.avif",
    category: "Skincare",
    rating: 4.7,
    reviews: 140,
    delivery: "2 Days Delivery",
    tag: "Popular"
  },
  {
    id: 12,
    name: "Glossy Lip Gloss Set",
    description: "Adds shine and hydration to lips with a subtle tint.",
    price: 20,
    image: "https://i.ibb.co.com/TDbb7nxj/glosy.avif",
    category: "Makeup",
    rating: 4.5,
    reviews: 310,
    delivery: "1 Day Express Delivery",
    tag: "New Arrival"
  },
  {
    id: 13,
    name: "Detoxifying Clay Mask",
    description: "Draws out impurities and tightens pores for clear skin.",
    price: 35,
    image: "https://i.ibb.co.com/nqQMzKV7/masktype.avif",
    category: "Skincare",
    rating: 4.8,
    reviews: 190,
    delivery: "2 Days Free Shipping",
    tag: "Best Seller"
  },
  {
    id: 14,
    name: "Contour & Bronzer Palette",
    description: "Define facial features and create natural-looking shadows.",
    price: 50,
    image: "https://i.ibb.co.com/Df9XbQ3Q/view-eyeshadow-palette-with-cosmetic-powder-23-2150260881.avif",
    category: "Makeup",
    rating: 4.7,
    reviews: 170,
    delivery: "3 Days Delivery",
    tag: "Popular"
  },
  {
    id: 15,
    name: "Soothing Aloe Vera Gel",
    description: "Calms irritated skin and provides deep hydration.",
    price: 18,
    image: "https://i.ibb.co.com/rKH7Q1Fc/alovera.jpg",
    category: "Skincare",
    rating: 4.6,
    reviews: 220,
    delivery: "2 Days Delivery",
    tag: "New Arrival"
  },
  {
    id: 16,
    name: "Shimmer Eyeshadow Palette",
    description: "Highly pigmented eyeshadows in 12 vibrant shades for stunning looks.",
    price: 60,
    image: "https://i.ibb.co.com/Zz4qDycg/shadow.avif",
    category: "Makeup",
    rating: 4.9,
    reviews: 180,
    delivery: "2 Days Free Shipping",
    tag: "Limited Edition"
  }
];


// GET all items
app.get("/items", (req, res) => {
  res.json(items);
});

// GET item by id
app.get("/items/:id", (req, res) => {
  const item = items.find(i => i.id == req.params.id);
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(item);
});

// add product 
app.post("/items", (req, res) => {
  const newItem = {
    id: items.length + 1,
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    image: req.body.image || "https://via.placeholder.com/150"
  };
  items.push(newItem);
  res.json({ message: "Item added successfully", item: newItem });
});


const PORT = 5000;
app.listen(PORT, () => console.log(`Backend server running at http://localhost:${PORT}`));
