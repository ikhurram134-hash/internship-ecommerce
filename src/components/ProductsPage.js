// // // // import React, { useEffect, useState } from "react";
// // // // import { useParams } from "react-router-dom";

// // // // import {
// // // //   collection,
// // // //   getDocs
// // // // } from "firebase/firestore";

// // // // import { db } from "./FirebaseConfig";
// // // // import { filterConfig } from "./filterConfig";
// // // // import { useNavigate } from "react-router-dom";



// // // // function ProductsPage() {

// // // // const navigate = useNavigate();

// // // //   const { category } = useParams();

// // // //   const [products, setProducts] = useState([]);
// // // //   const [filteredProducts, setFilteredProducts] = useState([]);

// // // //   const [selectedFilters, setSelectedFilters] = useState({});

// // // //   // FILTER CONFIG OF CURRENT CATEGORY
// // // //   const currentFilters =
// // // //     filterConfig[category] || {};

// // // //   useEffect(() => {

// // // //     const fetchProducts = async () => {

// // // //       const snapshot = await getDocs(
// // // //         collection(db, "products")
// // // //       );

// // // //       let data = snapshot.docs.map((doc) => ({
// // // //         id: doc.id,
// // // //         ...doc.data()
// // // //       }));


// // // //       // CATEGORY FILTER
// // // //       if (category) {

// // // //         data = data.filter(
// // // //           (item) =>
// // // //             item.categorySlug === category
// // // //         );

// // // //       }

// // // //       setProducts(data);
// // // //       setFilteredProducts(data);

// // // //     };

// // // //     fetchProducts();

// // // //   }, [category]);


// // // //   // HANDLE FILTER CHANGE
// // // //   const handleFilter = (
// // // //     filterType,
// // // //     value
// // // //   ) => {

// // // //     const updatedFilters = {
// // // //       ...selectedFilters,
// // // //       [filterType]: value
// // // //     };

// // // //     setSelectedFilters(updatedFilters);

// // // //     let updatedProducts = [...products];

// // // //     Object.keys(updatedFilters).forEach((key) => {

// // // //       updatedProducts =
// // // //         updatedProducts.filter(
// // // //           (product) =>
// // // //             product[key] === updatedFilters[key]
// // // //         );

// // // //     });

// // // //     setFilteredProducts(updatedProducts);

// // // //   };


// // // //   return (

// // // //     <div className="products-page">
        

// // // //       {/* SIDEBAR */}

// // // //       <div className="sidebar">
        

// // // //         <h3>Filters</h3>
// // // //         <div className="filter-group">
// // // //   <h4>Category</h4>

// // // //   {["electronics", "Home Interiors", "sports"].map((cat) => (
// // // //     <label key={cat}>
// // // //       <input
// // // //         type="radio"
// // // //         name="category"
// // // //         checked={category === cat}
// // // //         onChange={() => navigate(`/products/${cat}`)}
// // // //       />
// // // //       {cat}
// // // //     </label>
// // // //   ))}
// // // // </div>

// // // //         {
// // // //           Object.entries(currentFilters)
// // // //             .map(([filterName, values]) => (

// // // //               values !== true && (

// // // //                 <div
// // // //                   className="filter-group"
// // // //                   key={filterName}
// // // //                 >

// // // //                   <h4>{filterName}</h4>

// // // //                   {
// // // //                     values.map((item) => (

// // // //                       <label key={item}>

// // // //                         <input
// // // //                           type="radio"
// // // //                           name={filterName}
// // // //                           onChange={() =>
// // // //                             handleFilter(
// // // //                               filterName,
// // // //                               item
// // // //                             )
// // // //                           }
// // // //                         />

// // // //                         {item}

// // // //                       </label>

// // // //                     ))
// // // //                   }

// // // //                 </div>

// // // //               )

// // // //             ))
// // // //         }

// // // //       </div>


// // // //       {/* PRODUCTS */}

// // // //       <div className="products-grid">

// // // //   {
// // // //     filteredProducts.map((product) => (

// // // //       <div
// // // //         className="product-card"
// // // //         key={product.id}
// // // //       >

// // // //         <img
// // // //           src={product.image}
// // // //           alt={product.name}
// // // //         />

// // // //         <div className="product-content">

// // // //             <div className="price">
// // // //             $ {product.price}
// // // //           </div>

// // // //           <h3>
// // // //             {product.name}
// // // //           </h3>

          

// // // //           <p className="description">
// // // //             {product.description}
// // // //           </p>

          

// // // //         </div>

// // // //       </div>

// // // //     ))
// // // //   }

// // // // </div>

// // // //     </div>

// // // //   );

// // // // }

// // // // export default ProductsPage;
// // // import React, { useEffect, useState } from "react";
// // // import { useParams, useNavigate } from "react-router-dom";

// // // import { collection, getDocs } from "firebase/firestore";
// // // import { db } from "./FirebaseConfig";
// // // import { filterConfig } from "./filterConfig";

// // // function ProductsPage() {
// // //   const navigate = useNavigate();
// // //   const { category } = useParams();

// // //   const [categories, setCategories] = useState([]);

// // //   const [products, setProducts] = useState([]);
// // //   const [filteredProducts, setFilteredProducts] = useState([]);

// // //   const [selectedFilters, setSelectedFilters] = useState({});

// // //   // 1️⃣ FETCH CATEGORIES
// // //   useEffect(() => {
// // //     const fetchCategories = async () => {
// // //       const snapshot = await getDocs(collection(db, "categories"));

// // //       const data = snapshot.docs.map((doc) => ({
// // //         id: doc.id,
// // //         ...doc.data(),
// // //       }));

// // //       setCategories(data);
// // //     };

// // //     fetchCategories();
// // //   }, []);

// // //   // 2️⃣ GET CURRENT CATEGORY ID FROM URL
// // //   const categoryId = categories.find(
// // //     (cat) =>
// // //       cat.name.toLowerCase().replace(/\s+/g, "-") === category
// // //   )?.id;

// // //   // 3️⃣ GET FILTER CONFIG FOR CATEGORY
// // //   const currentFilters = filterConfig[category] || {};

// // //   // 4️⃣ FETCH PRODUCTS
// // //   useEffect(() => {
// // //     const fetchProducts = async () => {
// // //       const snapshot = await getDocs(collection(db, "products"));

// // //       let data = snapshot.docs.map((doc) => ({
// // //         id: doc.id,
// // //         ...doc.data(),
// // //       }));

// // //       // CATEGORY FILTER (IMPORTANT FIX)
// // //       if (categoryId) {
// // //         data = data.filter(
// // //           (item) => item.categoryId === categoryId
// // //         );
// // //       }

// // //       setProducts(data);
// // //       setFilteredProducts(data);
// // //       setSelectedFilters({});
// // //     };

// // //     fetchProducts();
// // //   }, [categoryId]);

// // //   // 5️⃣ HANDLE FILTER CHANGE
// // //   const handleFilter = (filterType, value) => {
// // //     const updatedFilters = {
// // //       ...selectedFilters,
// // //       [filterType]: value,
// // //     };

// // //     setSelectedFilters(updatedFilters);

// // //     let updatedProducts = [...products];

// // //     Object.entries(updatedFilters).forEach(([key, val]) => {
// // //       if (!val) return;

// // //       updatedProducts = updatedProducts.filter(
// // //         (product) => product[key] === val
// // //       );
// // //     });

// // //     setFilteredProducts(updatedProducts);
// // //   };

// // //   return (
// // //     <div className="products-page">

// // //       {/* SIDEBAR */}
// // //       <div className="sidebar">
// // //         <h3>Filters</h3>

// // //         {/* CATEGORY FILTER */}
// // //         <div className="filter-group">
// // //           <h4>Category</h4>

// // //           {categories.map((cat) => {
// // //             const slug = cat.name.toLowerCase().replace(/\s+/g, "-");

// // //             return (
// // //               <label key={cat.id}>
// // //                 <input
// // //                   type="radio"
// // //                   name="category"
// // //                   checked={category === slug}
// // //                   onChange={() => navigate(`/products/${slug}`)}
// // //                 />
// // //                 {cat.name}
// // //               </label>
// // //             );
// // //           })}
// // //         </div>

// // //         {/* DYNAMIC FILTERS */}
// // //         {Object.entries(currentFilters).map(
// // //           ([filterName, values]) =>
// // //             values !== true && (
// // //               <div className="filter-group" key={filterName}>
// // //                 <h4>{filterName}</h4>

// // //                 {values.map((item) => (
// // //                   <label key={item}>
// // //                     <input
// // //                       type="radio"
// // //                       name={filterName}
// // //                       onChange={() =>
// // //                         handleFilter(filterName, item)
// // //                       }
// // //                     />
// // //                     {item}
// // //                   </label>
// // //                 ))}
// // //               </div>
// // //             )
// // //         )}
// // //       </div>

// // //       {/* PRODUCTS */}
// // //       <div className="products-grid">
// // //         {filteredProducts.map((product) => (
// // //           <div className="product-card" key={product.id}>
// // //             <img src={product.image} alt={product.name} />

// // //             <div className="product-content">
// // //               <div className="price">$ {product.price}</div>

// // //               <h3>{product.name}</h3>

// // //               <p className="description">
// // //                 {product.description}
// // //               </p>
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default ProductsPage;
// // import React, { useEffect, useState, useMemo } from "react";
// // import { useParams, useNavigate } from "react-router-dom";
// // import { collection, getDocs } from "firebase/firestore";
// // import { db } from "./FirebaseConfig";

// // function ProductsPage() {
// //   const navigate = useNavigate();
// //   const { category } = useParams();

// //   const [categories, setCategories] = useState([]);
// //   const [products, setProducts] = useState([]);
// //   const [filteredProducts, setFilteredProducts] = useState([]);

// //   const [selectedFilters, setSelectedFilters] = useState({});

// //   // -----------------------------
// //   // 1️⃣ FETCH CATEGORIES
// //   // -----------------------------
// //   useEffect(() => {
// //     const fetchCategories = async () => {
// //       const snapshot = await getDocs(collection(db, "categories"));

// //       const data = snapshot.docs.map((doc) => ({
// //         id: doc.id,
// //         ...doc.data(),
// //       }));

// //       setCategories(data);
// //     };

// //     fetchCategories();
// //   }, []);

// //   // -----------------------------
// //   // 2️⃣ NORMALIZE SLUG
// //   // -----------------------------
// //   const normalize = (str) =>
// //     str?.toLowerCase().replace(/\s+/g, "-");

// //   const categoryId = categories.find(
// //     (cat) => normalize(cat.name) === category
// //   )?.id;

// //   // -----------------------------
// //   // 3️⃣ FETCH PRODUCTS
// //   // -----------------------------
// //   useEffect(() => {
// //     const fetchProducts = async () => {
// //       const snapshot = await getDocs(collection(db, "products"));

// //       let data = snapshot.docs.map((doc) => ({
// //         id: doc.id,
// //         ...doc.data(),
// //       }));

// //       // CATEGORY FILTER (ID BASED)
// //       if (categoryId) {
// //         data = data.filter(
// //           (item) => item.categoryId === categoryId
// //         );
// //       }

// //       setProducts(data);
// //       setFilteredProducts(data);
// //       setSelectedFilters({});
// //     };

// //     fetchProducts();
// //   }, [categoryId]);

// //   // -----------------------------
// //   // 4️⃣ AUTO BUILD FILTERS
// //   // -----------------------------
// //   const currentFilters = useMemo(() => {
// //     const filters = {};

// //     products.forEach((product) => {
// //       Object.keys(product).forEach((key) => {
// //         if (
// //           key === "id" ||
// //           key === "name" ||
// //           key === "price" ||
// //           key === "image" ||
// //           key === "description" ||
// //           key === "categoryId"
// //         )
// //           return;

// //         if (!filters[key]) {
// //           filters[key] = new Set();
// //         }

// //         filters[key].add(product[key]);
// //       });
// //     });

// //     Object.keys(filters).forEach((key) => {
// //       filters[key] = Array.from(filters[key]);
// //     });

// //     return filters;
// //   }, [products]);

// //   // -----------------------------
// //   // 5️⃣ HANDLE FILTER CHANGE
// //   // -----------------------------
// //   const handleFilter = (filterType, value) => {
// //     const updatedFilters = {
// //       ...selectedFilters,
// //       [filterType]: value,
// //     };

// //     setSelectedFilters(updatedFilters);

// //     let updatedProducts = [...products];

// //     Object.entries(updatedFilters).forEach(([key, val]) => {
// //       if (!val) return;

// //       updatedProducts = updatedProducts.filter(
// //         (p) => p[key] === val
// //       );
// //     });

// //     setFilteredProducts(updatedProducts);
// //   };
  

// //   // -----------------------------
// //   // 6️⃣ CATEGORY NAVIGATION SLUG
// //   // -----------------------------
// //   const handleCategoryChange = (cat) => {
// //     const slug = normalize(cat.name);
// //     navigate(`/products/${slug}`);
// //   };

// //   // -----------------------------
// //   // UI
// //   // -----------------------------
// //   return (
// //     <div className="products-page">

// //       {/* SIDEBAR */}
// //       <div className="sidebar">

// //         <h3>Categories</h3>

// //         {categories.map((cat) => (
// //           <label key={cat.id}>
// //             <input
// //               type="radio"
// //               name="category"
// //               checked={normalize(cat.name) === category}
// //               onChange={() => handleCategoryChange(cat)}
// //             />
// //             {cat.name}
// //           </label>
// //         ))}

// //         <hr />

// //         <h3>Filters</h3>

// //         {Object.entries(currentFilters).map(
// //           ([filterName, values]) => (
// //             <div key={filterName} className="filter-group">
// //               <h4>{filterName}</h4>

// //               {values.map((value) => (
// //   typeof value !== "object" && (
// //     <label key={String(value)}>
// //       <input
// //         type="radio"
// //         name={filterName}
// //         onChange={() =>
// //           handleFilter(filterName, value)
// //         }
// //       />
// //       {String(value)}
// //     </label>
// //   )
// // ))}
// //             </div>
// //           )
// //         )}
// //       </div>

// //       {/* PRODUCTS */}
// //       <div className="products-grid">
// //         {filteredProducts.map((product) => (
// //           <div className="product-card" key={product.id}>
// //             <img src={product.image} alt={product.name} />

// //             <div className="product-content">
// //               <div className="price">$ {product.price}</div>
// //               <h3>{product.name}</h3>
// //               <p>{product.description}</p>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// // export default ProductsPage;
// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { collection, getDocs } from "firebase/firestore";
// import { db } from "./FirebaseConfig";
// import filterConfig from "./filterConfig";


// function ProductsPage() {
//   const navigate = useNavigate();
//   const { category } = useParams();

//   const [categories, setCategories] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [selectedFilters, setSelectedFilters] = useState({});

//   const normalize = (str) =>
//   str
//     ?.trim()
//     .toLowerCase()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-+|-+$/g, "");
//   // ---------------- FETCH CATEGORIES ----------------
//   useEffect(() => {
//     const fetchCategories = async () => {
//       const snapshot = await getDocs(collection(db, "categories"));

//       const data = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));

//       setCategories(data);
//     };

//     fetchCategories();
//   }, []);

//   // get categoryId from slug
//   const categoryId = categories.find(
//     (cat) => normalize(cat.name) === category
//   )?.id;

//   // ---------------- FETCH PRODUCTS ----------------
//   useEffect(() => {
//     const fetchProducts = async () => {
//       const snapshot = await getDocs(collection(db, "products"));

//       let data = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));

//       if (categoryId) {
//         data = data.filter(
//           (item) => item.categoryId === categoryId
//         );
//       }

//       setProducts(data);
//       setFilteredProducts(data);
//       setSelectedFilters({});
//     };

//     fetchProducts();
//   }, [categoryId]);

//   // ---------------- FILTER CONFIG ----------------
// const currentFilters =
//   category && filterConfig[category]
//     ? filterConfig[category]
//     : {};
//   // ---------------- HANDLE FILTER ----------------
//   const handleFilter = (type, value) => {
//     const updated = {
//       ...selectedFilters,
//       [type]: value,
//     };

//     setSelectedFilters(updated);

//     let updatedProducts = [...products];

//     Object.entries(updated).forEach(([key, val]) => {
//       updatedProducts = updatedProducts.filter(
//         (p) => p[key] === val
//       );
//     });

//     setFilteredProducts(updatedProducts);
//   };

//   // ---------------- CATEGORY CHANGE ----------------
//   const handleCategoryChange = (cat) => {
//     const slug = normalize(cat.name);
//     navigate(`/products/${slug}`);
//   };

//   return (

//  <div className="shop-page">
  

//       {/* SIDEBAR */}

//       <div className="filter-sidebar">
//                 <div className="sidebar-dividers mt-0"></div>


        
//         {
//           Object.entries(currentFilters)

//             .filter(([_, values]) =>
//               Array.isArray(values)
//             )

//             .map(([filterName, values]) => (

//               <div
//                 key={filterName}
//                 className="filter-group "
//               >

//                 <h4>
//                   {filterName}
//                 </h4>

//                 {
//                   values.map((value) => (

//                     <label
//                       key={value}
//                       className="filter-option"
//                     >

//                       <input 
//                         type="checkbox"
//                         onChange={() =>
//                           handleFilter(
//                             filterName,
//                             value
//                           )
//                         }
//                       />
                      

//                       {value}
                      

//                     </label>

//                   ))
//                 }
//         <div className="sidebar-divider"></div>

//               </div>

//             ))
//         }

//       </div>
      
//         <div className="shop-content">

//         {/* TOP BAR */}

//         <div className="shop-topbar">

//           <div className="items-count">

//             <strong>
//               {filteredProducts.length}
//             </strong>

//             {" "}items found

//           </div>

//           <div className="topbar-right">

//             <select>

//               <option>
//                 Featured
//               </option>

//               <option>
//                 Newest
//               </option>

//               <option>
//                 Price Low
//               </option>

//               <option>
//                 Price High
//               </option>

//             </select>

//           </div>

//         </div>

//        {/* PRODUCTS */}

//         <div className="products-grid">

//           {
//             filteredProducts.map((product) => (

//               <div
//                 className="product-card"
//                 key={product.id}
//                onClick={() =>
//           navigate(
//             `/products/details/${product.id}`
//           )
//         }
//       >

//                 {/* IMAGE */}

//                 <div className="product-image">

//                   <img
//                     src={product.image}
//                     alt={product.name}
//                   />

//                 </div>

//                 {/* CONTENT */}

//                 <div className="product-info">

//                   <div className="price-row">

//                     <span className="new-price">
//                       ${product.price}
//                     </span>

//                     <span className="old-price">
//                       $128.00
//                     </span>

//                   </div>

//                   <div className="rating">

//                     ★★★★★

//                     <span>
//                       {" "}7.5
//                     </span>

//                   </div>

//                   <h3 className="product-title">
//                     {product.name}
//                   </h3>

//                   <p className="product-desc">
//                     {product.description}
//                   </p>

//                 </div>
//  </div>

//             ))
//           }

//         </div>


//     </div>
//     </div>
//   );
// }

// export default ProductsPage;
import React, {
  useEffect,
  useState
} from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import {
  collection,
  getDocs
} from "firebase/firestore";

import { db } from "./FirebaseConfig";

import filterConfig from "./filterConfig";

function ProductsPage() {

  const navigate = useNavigate();

  const { category } = useParams();

  const [categories, setCategories] =
    useState([]);

  const [products, setProducts] =
    useState([]);

  const [filteredProducts, setFilteredProducts] =
    useState([]);

  const [selectedFilters, setSelectedFilters] =
    useState({});

  const [showMobileFilters, setShowMobileFilters] =
    useState(false);

  const normalize = (str) =>

    str
      ?.trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  // FETCH CATEGORIES

  useEffect(() => {

    const fetchCategories = async () => {

      const snapshot = await getDocs(
        collection(db, "categories")
      );

      const data = snapshot.docs.map((doc) => ({

        id: doc.id,

        ...doc.data(),
      }));

      setCategories(data);
    };

    fetchCategories();

  }, []);

  // CATEGORY ID

  const categoryId = categories.find(

    (cat) =>
      normalize(cat.name) === category

  )?.id;

  // FETCH PRODUCTS

  useEffect(() => {

    const fetchProducts = async () => {

      const snapshot = await getDocs(
        collection(db, "products")
      );

      let data = snapshot.docs.map((doc) => ({

        id: doc.id,

        ...doc.data(),
      }));

      if (categoryId) {

        data = data.filter(

          (item) =>
            item.categoryId === categoryId
        );
      }

      setProducts(data);

      setFilteredProducts(data);

      setSelectedFilters({});
    };

    fetchProducts();

  }, [categoryId]);

  // FILTER CONFIG

  const currentFilters =

    category && filterConfig[category]

      ? filterConfig[category]

      : {};

  // HANDLE FILTER

  const handleFilter = (type, value) => {

    const updated = {

      ...selectedFilters,

      [type]:
        selectedFilters[type] === value
          ? null
          : value,
    };

    Object.keys(updated).forEach((key) => {

      if (!updated[key]) {
        delete updated[key];
      }
    });

    setSelectedFilters(updated);

    let updatedProducts = [...products];

    Object.entries(updated).forEach(([key, val]) => {

      updatedProducts =
        updatedProducts.filter(

          (p) =>

            String(p[key])
              .toLowerCase() ===
            String(val)
              .toLowerCase()
        );
    });

    setFilteredProducts(updatedProducts);
  };

  return (

    <div className="shop-page">

      {/* SIDEBAR */}

      <div
        className={
          showMobileFilters

            ? "filter-sidebar mobile-open"

            : "filter-sidebar"
        }
      >

        {/* MOBILE HEADER */}

        <div className="mobile-filter-header">

          <h3>
            Filters
          </h3>

          <button
            onClick={() =>
              setShowMobileFilters(false)
            }
          >

            ✕

          </button>

        </div>

        <div className="sidebar-dividers mt-0"></div>

        {
          Object.entries(currentFilters)

            .filter(([_, values]) =>
              Array.isArray(values)
            )

            .map(([filterName, values]) => (

              <div
                key={filterName}
                className="filter-group"
              >

                <h4>
                  {filterName}
                </h4>

                {
                  values.map((value) => (

                    <label
                      key={value}
                      className="filter-option"
                    >

                      <input
                        type="checkbox"

                        checked={
                          selectedFilters[
                            filterName
                          ] === value
                        }

                        onChange={() =>
                          handleFilter(
                            filterName,
                            value
                          )
                        }
                      />

                      {value}

                    </label>

                  ))
                }

                <div className="sidebar-divider"></div>

              </div>

            ))
        }

      </div>

      {/* OVERLAY */}

      {
        showMobileFilters && (

          <div
            className="filter-overlay"

            onClick={() =>
              setShowMobileFilters(false)
            }
          ></div>

        )
      }

      {/* CONTENT */}

      <div className="shop-content">

        {/* TOPBAR */}

        <div className="shop-topbar">
 <div className="items-count">

           <strong>
              {filteredProducts.length}
           </strong>

             {" "}items found

           </div>
          

          <button
            className="mobile-filter-btn"

            onClick={() =>
              setShowMobileFilters(true)
            }
          >

            Filter (
            {
              Object.keys(selectedFilters)
                .length
            }
            )

          </button>

        </div>

        {/* FILTER BADGES */}

        <div className="mobile-filter-badges">

          {
            Object.entries(selectedFilters)

              .map(([key, value]) => (

                <div
                  key={key}
                  className="filter-badge"
                >

                  {value}

                  <span
                    onClick={() =>
                      handleFilter(
                        key,
                        value
                      )
                    }
                  >

                    ×

                  </span>

                </div>

              ))
          }

        </div>

        {/* PRODUCTS */}

        <div className="products-grid">

          {
            filteredProducts.map((product) => (

              <div
                className="product-card"

                key={product.id}

                onClick={() =>
                  navigate(
                    `/products/details/${product.id}`
                  )
                }
              >

                {/* IMAGE */}

                <div className="product-image">

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                </div>

                {/* CONTENT */}

                <div className="product-info">

                  <h3 className="product-title">

                    {product.name}

                  </h3>

                  <div className="price-row">

                    <span className="new-price">

                      ${product.price}

                    </span>

                  </div>

                  <div className="rating">

                    ★★★★☆

                    <span>
                      {" "}7.5
                    </span>

                    <span className="orders">

                      • 154 orders

                    </span>

                  </div>

                 <p className="product-desc">
                    {product.description}
                  </p>

                </div>

              </div>

            ))
          }

        </div>

      </div>

    </div>
  );
}

export default ProductsPage;