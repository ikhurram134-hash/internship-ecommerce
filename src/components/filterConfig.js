const filterConfig = {
  "electronics": {
    brand: ["Apple", "Samsung", "Sony", "Dell"],
    price: true,
    condition: ["new", "used"],
    warranty: ["yes", "no"],
    subCategory: [
      "phones",
      "tv",
      "audio",
      "laptop",
      "watches",
      "camera",
      "accessories",
      "gaming",
      "home-appliances",
      "tablet",
    ],
  },

  "clothes-and-wear": {
    brand: ["Zara", "H&M", "Nike", "Adidas"],
    size: ["S", "M", "L", "XL"],
    color: ["black", "white", "red", "blue"],
    gender: ["male", "female",],
    price: true,
  },

  "computer and tech": {
    brand: ["Dell", "HP", "Apple", "Lenovo"],
    cpu: ["i3", "i5", "i7", "i9"],
    ram: ["4GB", "8GB", "16GB", "32GB"],
    storage: ["256GB", "512GB", "1TB"],
    price: true,
  },

  "tools equipment": {
    brand: ["Bosch", "Makita", "Stanley"],
    type: ["hand tools", "power tools"],
    material: ["steel", "iron"],
    price: true,
  },

  "sports and outdoors": {
    brand: ["Nike", "Adidas", "Puma"],
    type: ["fitness", "camping", "football", "cricket"],
    gender: ["male", "female", "unisex"],
    price: true,
  },

  "animal-and-pets": {
    petType: ["dog", "cat", "bird", "fish"],
    productType: ["food", "toy", "medicine", "accessories"],
    brand: ["Royal Canin", "Pedigree"],
    price: true,
  },

  "home-interiors": {
     subCategory: ["lightning", "Table", "Furniture","Decor"],
    room: ["Living", "Dining", "Bedroom"],
  style: ["Modern", "Classic", "Luxury"],
  },
};
export default filterConfig;