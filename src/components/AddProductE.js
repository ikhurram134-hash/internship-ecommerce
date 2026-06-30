import React, { useState } from "react";
import { db } from "./FirebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const AddProductE = () => {
  const [loading, setLoading] = useState(false);

  const categoryId = "uAqOujAQlmcmpyTCqQlE";

const sampleProducts = [
  {
    name: "iPhone 15 Pro Color-black",
    price: 1299,
    image: "https://i.ibb.co/HDBnTfpW/images-9-removebg-preview.png",
    brand: "Apple",
    stock: 15,
    order: 0,
    subCategory: "phones",
    warranty: "yes",
    description: "Latest Apple flagship smartphone.",
  },
  {
    name: "Samsung Smart TV 55 Inch",
    price: 899,
    image: "https://i.ibb.co/DPSMp68J/images-10-removebg-preview.png",
    brand: "Samsung",
    stock: 8,
    order: 1,
    subCategory: "tv",
    warranty: "yes",
    description: "4K UHD smart television with HDR.",
  },
  {
    name: "Sony Wireless Headphones",
    price: 220,
    image: "https://i.ibb.co/VFm38py/images-11-removebg-preview.png",
    brand: "Sony",
    stock: 30,
    order: 2,
    subCategory: "audio",
    warranty: "yes",
    description: "Noise cancelling premium headphones.",
  },
  {
    name: "Gaming Laptop RTX 4070",
    price: 1850,
    image: "https://i.ibb.co/RpQWRZnM/images-12-removebg-preview.png",
    brand: "Dell",
    stock: 6,
    order: 3,
    subCategory: "Gaming",
    warranty: "yes",
    description: "High performance gaming laptop.",
  },
  {
    name: "Apple Watch Series 9",
    price: 499,
    image:
      "https://i.ibb.co/W4DDgjzr/refurb-41-cell-stainless-graphite-sport-band-midnight-s9-removebg-preview.png",
    stock: 20,
    brand: "Apple",
    order: 4,
    subCategory: "watches",
    warranty: "yes",
    description: "Advanced smartwatch with fitness tracking.",
  },
  {
    name: "Sony Bluetooth Speaker",
    price: 75,
    image: "https://i.ibb.co/pBMVhjBz/images-13-removebg-preview.png",
    stock: 40,
    brand: "Sony",
    order: 5,
    subCategory: "audio",
    warranty: "no",
    description: "Portable wireless speaker with deep bass.",
  },
  {
    name: "Canon DSLR Camera",
    price: 1400,
    image:
      "https://i.ibb.co/cKBVcCv5/lg-esh-CGpj-Vx-IVT9-Q2-Xzt3h6-By-P8-Yc-ZPW03-QLNc-Jg5-Y-removebg-preview.png",
    stock: 9,
    brand: "Canon",
    order: 6,
    subCategory: "camera",
    warranty: "yes",
    description: "Professional DSLR photography camera.",
  },
  {
    name: "Mechanical Keyboard",
    price: 120,
    image:
      "https://i.ibb.co/nq9F3ygm/b26046564822235e3e5e0101fa54c11f-jpg-720x720q80-removebg-preview.png",
    stock: 35,
    brand: "Dell",
    order: 7,
    subCategory: "accessories",
    warranty: "no",
    description: "RGB mechanical keyboard for gaming.",
  },
  {
    name: "Gaming Mouse",
    price: 65,
    image: "https://i.ibb.co/QvwXrQ13/images-14-removebg-preview.png",
    stock: 50,
    brand: "Dell",
    order: 8,
    subCategory: "gaming",
    warranty: "no",
    description: "Ergonomic gaming mouse with RGB.",
  },
  {
    name: "Dell Ultrawide Monitor",
    price: 550,
    image:
      "https://i.ibb.co/cXYcjd8D/images-15-removebg-preview.png",
    brand: "Dell",
    stock: 12,
    order: 9,
    subCategory: "accessories",
    warranty: "yes",
    description: "Ultra-wide curved monitor for productivity.",
  },
  {
    name: "AirPods Pro",
    price: 249,
    image:
      "https://i.ibb.co/Xx5C6DK1/download-1-removebg-preview-1.png",
    stock: 25,
    brand: "Apple",
    order: 10,
    subCategory: "audio",
    warranty: "yes",
    description: "Apple wireless earbuds with ANC.",
  },
  
  {
    name: "PlayStation 5",
    price: 699,
    image:
      "https://i.ibb.co/sJ6qT1HZ/befunky-photo-15-82060-2306851-010825123503002-removebg-preview.png",
    stock: 7,
    brand: "Sony",
    order: 12,
    subCategory: "gaming",
    warranty: "yes",
    description: "Next generation Sony gaming console.",
  },
  {
    name: "Xbox Series X",
    price: 680,
    image:
      "https://i.ibb.co/PvPvLdNw/images-16-removebg-preview.png",
    stock: 9,
    brand: "Samsung",
    order: 13,
    subCategory: "gaming",
    warranty: "no",
    description: "Powerful Microsoft gaming console.",
  },
 
  {
    name: "Wireless Charger",
    price: 35,
    image:
      "https://i.ibb.co/zpDrDxx/samsung-fast-wireless-charger-qi-stand-ep-ng930-removebg-preview.png",
    stock: 60,
    brand: "Samsung",
    order: 15,
    subCategory: "accessories",
    warranty: "no",
    description: "Fast wireless charging pad.",
  },
  {
    name: "MacBook Pro M3",
    price: 2400,
    image:
      "https://i.ibb.co/Kj0XVxtz/img-Mac-Book-Air-13-Inch-35786-scaled-removebg-preview.png",
    stock: 5,
    brand: "Apple",
    order: 16,
    subCategory: "laptop",
    warranty: "yes",
    description: "Apple MacBook Pro with M3 chip.",
  },
 
  {
    name: "VR Headset",
    price: 430,
    image:
      "https://i.ibb.co/TDktB714/lg-r2-LPr-EIzf-Es-Ovj-Xh-Tv1-Ej0-Z5ema-Bx-A817jr6bvbx-1-removebg-preview.png",
    stock: 11,
    brand: "Sony",
    order: 18,
    subCategory: "gaming",
    warranty: "yes",
    description: "Immersive virtual reality headset.",
  },
  {
    name: "Smart Refrigerator",
    price: 2200,
    image:
      "https://i.ibb.co/Fdhz7vj/LG-Insta-View-GSXE91-EVAD-American-Style-Smart-Fridge-Freezer-Essence-Black-Steel-87-K578-FRSP.webp",
    stock: 3,
    brand: "Samsung",
    order: 19,
    subCategory: "home-appliances",
    warranty: "yes",
    description: "AI-powered smart refrigerator.",
  },
  {
    name: "Robot Vacuum Cleaner",
    price: 350,
    image:
      "https://i.ibb.co/tMTmKgP5/download-2.jpg",
    stock: 16,
    brand: "Samsung",
    order: 20,
    subCategory: "home-appliances",
    warranty: "yes",
    description: "Automatic robotic vacuum cleaner.",
  },
  {
    name: "Smart Microwave Oven",
    price: 290,
    image:
      "https://i.ibb.co/RTwHr7F4/SAMSUNG-MC35-R8088-LC-TC-800x.webp",
    stock: 14,
    brand: "Samsung",
    order: 21,
    subCategory: "home-appliances",
    warranty: "yes",
    description: "WiFi enabled smart microwave oven.",
  },
  {
    name: "Electric Kettle",
    price: 45,
    image:
      "https://i.ibb.co/279v8tn6/smart-electric-kettle-removebg-preview-1.png",
    stock: 55,
    brand: "Samsung",
    order: 22,
    subCategory: "home-appliances",
    warranty: "no",
    description: "Fast boiling electric kettle.",
  },
  
  {
    name: "Tablet Pro 12 Inch",
    price: 799,
    image:
      "https://i.ibb.co/fG2vmsC9/i-Pad-pro-12-9-2gen-png-removebg-preview.png",
    stock: 13,
    brand: "Apple",
    order: 24,
    subCategory: "tablet",
    warranty: "yes",
    description: "High performance professional tablet.",
  },
  // ADD THESE PRODUCTS INSIDE sampleProducts ARRAY

{
  name: "Samsung Galaxy S25 Ultra",
  price: 1499,
  image: "https://i.ibb.co/G6F0Gdz/images-17-removebg-preview.png",
  brand: "Samsung",
  stock: 10,
  order: 25,
  subCategory: "phones",
  warranty: "yes",
  description: "Premium Samsung flagship smartphone.",
},
{
  name: "iPhone 14",
  price: 999,
  image: "https://i.ibb.co/xtPp6mpp/iphone-14-purple-1-removebg-preview.png",
  brand: "Apple",
  stock: 18,
  order: 26,
  subCategory: "phones",
  warranty: "yes",
  description: "Powerful Apple smartphone with advanced camera.",
},
{
  name: "Sony Xperia 1 V",
  price: 1199,
  image: "https://i.ibb.co/tGr5sBH/images-18-removebg-preview.png",
  brand: "Sony",
  stock: 7,
  order: 27,
  subCategory: "phones",
  warranty: "yes",
  description: "Sony flagship phone with cinematic display.",
},
{
  name: "iphone 17 pro color-orange",
  price: 650,
  image: "https://i.ibb.co/ksggF68s/images-19-removebg-preview.png",
  brand: "Dell",
  stock: 12,
  order: 28,
  subCategory: "phones",
  warranty: "no",
  description: "Reliable business smartphone for productivity.",
},
{
  name: "Canon EOS R6 Camera",
  price: 2100,
  image: "https://i.ibb.co/prxV5rGg/download-3-removebg-preview.png",
  brand: "Canon",
  stock: 6,
  order: 29,
  subCategory: "camera",
  warranty: "yes",
  description: "Professional mirrorless camera with 4K video.",
},
{
  name: "Sony Alpha A7 IV",
  price: 2500,
  image: "https://i.ibb.co/PzCY5vFV/download-4-removebg-preview.png",
  brand: "Sony",
  stock: 5,
  order: 30,
  subCategory: "camera",
  warranty: "yes",
  description: "High-end Sony mirrorless photography camera.",
},
{
  name: "Samsung Action Camera",
  price: 320,
  image: "https://i.ibb.co/Q75QZkPZ/download-5-removebg-preview.png",
  brand: "Samsung",
  stock: 15,
  order: 31,
  subCategory: "camera",
  warranty: "no",
  description: "Compact action camera for outdoor adventures.",
},
{
  name: "Apple Watch Ultra 2",
  price: 899,
  image: "https://i.ibb.co/WWqfMW3X/download-6-removebg-preview.png",
  brand: "Apple",
  stock: 11,
  order: 32,
  subCategory: "watches",
  condition: "new",
  warranty: "yes",
  description: "Rugged premium Apple smartwatch.",
},
{
  name: "Samsung Galaxy Watch 7",
  price: 420,
  image: "https://i.ibb.co/PGTXCCb8/download-7-removebg-preview.png",
  brand: "Samsung",
  stock: 20,
  order: 33,
  subCategory: "watches",
  condition: "new",
  warranty: "yes",
  description: "Smart fitness watch with AMOLED display.",
},
{
  name: "Sony Smart Fitness Watch",
  price: 260,
  image: "https://i.ibb.co/1yJ0HcR/514c-BZZxi3-L-AC-UF1000-1000-QL80-removebg-preview.png",
  brand: "Sony",
  stock: 17,
  order: 34,
  subCategory: "watches",
  condition: "used",
  warranty: "no",
  description: "Fitness focused smartwatch with heart tracking.",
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

export default AddProductE;