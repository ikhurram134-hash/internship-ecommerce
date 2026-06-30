import React, { useState } from "react";
import { db } from "./FirebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const AddProduct = () => {
  const [loading, setLoading] = useState(false);

  const categoryId = "FUvY3KpebToCV8Z0dhpG";

 const sampleProducts = [
  {
    name: "Modern Sofa Set",
    price: 450,
    image: "https://i.ibb.co/JW2DS8gj/61-Kv-SYg1-EJL-AC-UF894-1000-QL80-removebg-preview.png",
    stock: 10,
    description: "Comfortable modern sofa set for living room.",
    subCategory: "Furniture",
    room: "Living",
    style: "Modern",
    order: 0,
  },
  {
    name: "Wooden Coffee Table",
    price: 120,
    image: "https://i.ibb.co/DPGfy8Qw/images-3-removebg-preview.png",
    stock: 25,
    description: "Elegant wooden coffee table for interiors.",
    subCategory: "Table",
    room: "Living",
    style: "Modern",
    order: 1,
  },
  {
    name: "Luxury Floor Lamp",
    price: 90,
    image: "https://i.ibb.co/MymW4jPv/images-4-removebg-preview.png",
    stock: 15,
    description: "Stylish floor lamp for modern homes.",
    subCategory: "Lighting",
    room: "Living",
    style: "Luxury",
    order: 2,
  },
  {
    name: "Wall Art Frame Set",
    price: 60,
    image: "https://i.ibb.co/Kz6trCyh/beautiful-crystal-butterfly-pattern-art-wooden-wall-frame-set-of-three-PF-7232-N-1-removebg-preview.png",
    stock: 40,
    description: "Decorative wall frames for living space.",
    subCategory: "Decor",
    room: "Living",
    style: "Modern",
    order: 3,
  },
  {
    name: "Velvet Cushion Set",
    price: 35,
    image: "https://i.ibb.co/600rbLBP/luxury-velvet-cushion-covers-grey-with-gold-497912-removebg-preview.png",
    stock: 60,
    description: "Soft velvet cushions for sofa decoration.",
    subCategory: "Furniture",
    room: "Living",
    style: "Luxury",
    order: 4,
  },
  {
    name: "Glass Coffee Table",
    price: 200,
    image: "https://i.ibb.co/JW7wfGfr/images-6-removebg-preview.png",
    stock: 12,
    description: "Premium glass table for modern interior.",
    subCategory: "Table",
    room: "Living",
    style: "Modern",
    order: 5,
  },
  {
    name: "Indoor Plant Pot Set",
    price: 40,
    image: "https://i.ibb.co/v4WGv0gF/images-7-removebg-preview.png",
    stock: 30,
    description: "Decorative plant pots for home greenery.",
    subCategory: "Decor",
    room: "Living",
    style: "Classic",
    order: 6,
  },
  {
    name: "Minimalist Wall Clock",
    price: 25,
    image: "https://i.ibb.co/5WYJdXXC/2c3455c6-5a69-4927-938e-4b52969d9c4d-removebg-preview.png",
    stock: 80,
    description: "Modern silent wall clock design.",
    subCategory: "Decor",
    room: "Living",
    style: "Classic",
    order: 7,
  },
  {
    name: "Ceiling Light",
    price: 75,
    image: "https://i.ibb.co/DPTf0tmc/1-1-removebg-preview.png",
    stock: 20,
    description: "Bright LED lighting for ceiling.",
    subCategory: "Lighting",
    room: "Living",
    style: "Modern",
    order: 8,
  },
  {
    name: "Wooden Bookshelf",
    price: 180,
    image: "https://i.ibb.co/b5xKdXwq/images-8-removebg-preview.png",
    stock: 18,
    description: "Spacious bookshelf for home storage.",
    subCategory: "Furniture",
    room: "Bedroom",
    style: "Modern",
    order: 9,
  },
  {
    name: "Luxury Rug Carpet",
    price: 150,
    image: "https://i.ibb.co/d0pdRK0n/Swipe-48-jpg-removebg-preview.png",
    stock: 22,
    description: "Soft carpet for elegant interiors.",
    subCategory: "Decor",
    room: "Living",
    style: "Luxury",
    order: 10,
  },
  {
    name: "Decorative Mirror",
    price: 95,
    image: "https://i.ibb.co/wFvqQ9cQ/4aa4946cfb414c260b241ebb32ac234f-removebg-preview.png",
    stock: 14,
    description: "Stylish mirror for bedroom or hallway.",
    subCategory: "Decor",
    room: "Bedroom",
    style: "Luxury",
    order: 11,
  },
  {
    name: "Wooden Dining Chair",
    price: 85,
    image: "https://i.ibb.co/fzKfbg8Q/images-20-removebg-preview.png",
    stock: 35,
    description: "Comfortable wooden dining chair.",
    subCategory: "Furniture",
    room: "Dining",
    style: "Classic",
    order: 12,
  },
  {
    name: "Modern Study Desk",
    price: 220,
    image: "https://i.ibb.co/RpWK2fRn/images-21-removebg-preview.png",
    stock: 10,
    description: "Study desk for home setup.",
    subCategory: "Furniture",
    room: "Bedroom",
    style: "Modern",
    order: 13,
  },
  {
    name: "Table Lamp Classic",
    price: 45,
    image: "https://i.ibb.co/RG8f3fS6/images-22-removebg-preview.png",
    stock: 50,
    description: "Classic table lamp for bedrooms.",
    subCategory: "Lighting",
    room: "Bedroom",
    style: "Classic",
    order: 14,
  },
  
  {
    name: "Luxury Bed Frame",
    price: 600,
    image: "https://i.ibb.co/xtvsvq9C/images-23.jpg",
    stock: 5,
    description: "Premium wooden bed frame.",
    subCategory: "Furniture",
    room: "Bedroom",
    style: "Luxury",
    order: 16,
  },
  {
    name: "Curtain Set Modern",
    price: 70,
    image: "https://i.ibb.co/0j9d8WTM/d434be0b12ca9cc87606bb812f6a3cf4-e1757871258449-1-removebg-preview.png",
    stock: 40,
    description: "Elegant curtains for living room.",
    subCategory: "Decor",
    room: "Living",
    style: "Modern",
    order: 17,
  },
  {
    name: "Scented Candles Pack",
    price: 20,
    image: "https://i.ibb.co/fVm03H1v/scented-candle-gift-set-combo-pack-4-removebg-preview.png",
    stock: 100,
    description: "Aromatic candles for relaxation.",
    subCategory: "Decor",
    room: "Bedroom",
    style: "Luxury",
    order: 18,
  },
  {
    name: "Wall Shelf Unit",
    price: 110,
    image: "https://i.ibb.co/N6s7JB9b/images-25-removebg-preview.png",
    stock: 28,
    description: "Floating shelves for wall storage.",
    subCategory: "Furniture",
    room: "Bedroom",
    style: "Classis",
    order: 19,
  },
  {
    name: "Decor Vase Set",
    price: 55,
    image: "https://i.ibb.co/35xcByQT/sustainable-golden-pomegranate-glory-luxury-decor-vase-set-of-3-by-artecasa-at-brownliving-944976-re.png",
    stock: 45,
    description: "Beautiful vases for home decor.",
    subCategory: "Decor",
    room: "Living",
    style: "Classic",
    order: 20,
  },
  {
    name: "TV Console Table",
    price: 280,
    image: "https://i.ibb.co/LXY9rMmW/images-27-removebg-preview.png",
    stock: 12,
    description: "Modern TV stand for living room.",
    subCategory: "Furniture",
    room: "Living",
    style: "Modern",
    order: 21,
  },
  {
    name: "Bedside Table",
    price: 95,
    image: "https://i.ibb.co/FbP3hWDL/images-29-removebg-preview.png",
    stock: 30,
    description: "Compact bedside storage table.",
    subCategory: "Table",
    room: "Bedroom",
    style: "Modern",
    order: 22,
  },
  {
    name: "Wall Mounted Rack",
    price: 65,
    image: "https://i.ibb.co/h5yh2HB/images-30-removebg-preview.png",
    stock: 25,
    description: "Hanging rack for home organization.",
    subCategory: "Furniture",
    room: "Living",
    style: "classic",
    order: 23,
  },
  {
    name: "Luxury Chandelier",
    price: 750,
    image: "https://i.ibb.co/0yCckkpR/images-31-removebg-preview.png",
    stock: 3,
    description: "Elegant chandelier for luxury interiors.",
    subCategory: "Lighting",
    room: "Living",
    style: "Luxury",
    order: 24,
  },
];
  const addProductsToFirestore = async () => {
    try {
      setLoading(true);

      for (let product of sampleProducts) {
        await addDoc(collection(db, "products"), {
          ...product,
          categoryId,
          createdAt: serverTimestamp(),
        });
      }

      alert("25 Products added successfully!");
    } catch (error) {
      console.error(error);
      alert("Error adding products");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upload 25 Home & Interior Products</h2>

      <button onClick={addProductsToFirestore} disabled={loading}>
        {loading ? "Adding..." : "Add 25 Products"}
      </button>
    </div>
  );
};

export default AddProduct;