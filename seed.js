const mongoose = require('mongoose');

const uri = 'mongodb://localhost:27017/aaraa-design';

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  category: String,
  variants: [{
    size: String,
    price: Number,
    quantity: Number
  }],
  images: [String]
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

const dummyProducts = [
  {
    name: "Midnight Silk Wrap",
    description: "An elegant, hand-dyed midnight blue silk wrap perfect for evening wear.",
    category: "Outerwear",
    variants: [
      { size: "S", price: 250, quantity: 5 },
      { size: "M", price: 250, quantity: 3 },
      { size: "L", price: 250, quantity: 2 }
    ],
    images: ["https://images.unsplash.com/photo-1550614000-4b95d466f50b?w=800&q=80"]
  },
  {
    name: "Blush Linen Co-ord",
    description: "Breathable and chic two-piece linen set in soft blush pink.",
    category: "Sets",
    variants: [
      { size: "XS", price: 180, quantity: 4 },
      { size: "S", price: 180, quantity: 6 },
      { size: "M", price: 180, quantity: 4 }
    ],
    images: ["https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80"]
  },
  {
    name: "Embroidered Velvet Gown",
    description: "A show-stopping emerald velvet gown featuring intricate gold embroidery.",
    category: "Dresses",
    variants: [
      { size: "M", price: 450, quantity: 2 },
      { size: "L", price: 450, quantity: 1 }
    ],
    images: ["https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80"]
  },
  {
    name: "Ivory Cotton Tunic",
    description: "A relaxed, airy cotton tunic for everyday elegance.",
    category: "Tops",
    variants: [
      { size: "S", price: 85, quantity: 10 },
      { size: "M", price: 85, quantity: 12 },
      { size: "L", price: 85, quantity: 5 }
    ],
    images: ["https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"]
  }
];

mongoose.connect(uri)
  .then(async () => {
    console.log('Connected to MongoDB');
    await Product.deleteMany({});
    console.log('Cleared existing products');
    await Product.insertMany(dummyProducts);
    console.log('Inserted dummy products');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error(err);
    mongoose.disconnect();
  });
