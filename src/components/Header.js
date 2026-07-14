// // import { useState } from "react";
// // import { Link } from "react-router-dom";
// // import { useRef } from "react";
// // import { FaShoppingBag, FaSearch } from "react-icons/fa";

// // function Header() {
// //   const [menuOpen, setMenuOpen] = useState(false);

// //   return (
// //     <header>
// //       <div className="top-header">
// //         <button
// //           className="menu-btn"
// //           onClick={() => setMenuOpen(!menuOpen)}
// //         >
// //           ☰
// //         </button>

// //         <div className="logo">
// //           <FaShoppingBag className="shop-icon" />
// //           <span>ShopEase</span>
// //         </div>

// //         {/* SEARCH */}
// //         <div className="search-bar">
// //           <input type="text" placeholder="Search products..." />
// //           <button>
// //             <FaSearch />
// //           </button>
// //         </div>
// //       </div>
// //       <hr className="divider" />
// //       <nav className="desktop-nav">
// //         <Link to="/">Home</Link>
// //         <Link to="/products">Products</Link>
// //         <Link to="/about">About</Link>
// //         <Link to="/contact">Contact</Link>
// //       </nav>
// //       <button
// //           className="menu-btn"
// //           onClick={() => setMenuOpen(!menuOpen)}
// //         >
// //           ☰
// //         </button>

// //       <div className={`sidebar ${menuOpen ? "active" : ""}`}>
// //         <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
// //         <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
// //         <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
// //         <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
// //       </div>
// //     </header>
// //   );
// // }

// // export default Header;
// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { FaShoppingBag, FaSearch, FaBars, FaTimes } from "react-icons/fa";
// import { collection, getDocs } from "firebase/firestore";
// import { db } from "./FirebaseConfig";

// function Header() {
// const [showSidebar, setShowSidebar] =
//   useState(false);
//   const [categories, setCategories] = useState([]);

//   const normalize = (str) =>
//   str
//     ?.trim()
//     .toLowerCase()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-+|-+$/g, "");

//     useEffect(() => {

//   const fetchCategories = async () => {

//     const snapshot = await getDocs(
//       collection(db, "categories")
//     );

//     const data = snapshot.docs.map((doc) => ({
//       id: doc.id,
//       ...doc.data(),
//     }));

//     setCategories(data);

//   };

//   fetchCategories();

// }, []);
//   return (
//     <header className="header">

//   {/* TOP HEADER */}

//   <div className="top-header">

//     {/* LEFT */}

//     <div className="mobile-left">

//       <button
//         className="mobile-menu-btn"
//         onClick={() =>
//           setShowSidebar(true)
//         }
//       >
//         <FaBars />
//       </button>

//       {/* LOGO */}

//       <div className="logo">

//         <FaShoppingBag className="shop-icon" />

//         <span>
//           ShopEase
//         </span>

//       </div>

//     </div>

//     {/* RIGHT CART */}

//     <div className="mobile-cart">

//       <FaShoppingBag />

//     </div>

//     {/* SEARCH BAR */}

//     <div className="search-bar">

//       <input
//         type="text"
//         placeholder="Search products..."
//       />

//       <button>
//         <FaSearch />
//       </button>

//     </div>

//   </div>

//   {/* MOBILE CATEGORY BADGES */}

//   <div className="mobile-categories">

//     {
//       categories.map((category) => (

//         <span
//           key={category.id}
//           className="category-badge"
//         >

//           {category.name}

//         </span>

//       ))
//     }

//   </div>

//   {/* DESKTOP NAV */}

//   <nav className="desktop-nav">

//     <Link to="/">Home</Link>

//     <Link to="/products">
//       Products
//     </Link>

//     <Link to="/about">
//       About
//     </Link>

//     <Link to="/contact">
//       Contact
//     </Link>

//   </nav>

//   {/* SIDEBAR */}

//   <div
//     className={
//       showSidebar
//         ? "category-sidebar active"
//         : "category-sidebar"
//     }
//   >

//     <div className="sidebar-header">

//       <h3>
//         Menu
//       </h3>

//       <FaTimes
//         className="close-btn"
//         onClick={() =>
//           setShowSidebar(false)
//         }
//       />

//     </div>

//     <Link to="/">Home</Link>

//     <Link to="/products">
//       Products
//     </Link>

//     <Link to="/about">
//       About
//     </Link>

//     <Link to="/contact">
//       Contact
//     </Link>

//   </div>

//   {
//     showSidebar && (

//       <div
//         className="sidebar-overlay"
//         onClick={() =>
//           setShowSidebar(false)
//         }
//       ></div>

//     )
//   }

// </header>
//   );
// }

// export default Header;
import React, { useEffect, useState } from "react";

import {
  Link
} from "react-router-dom";
import { auth } from "./FirebaseConfig";

import {
  FaShoppingBag,
  FaSearch,
  FaBars,
  FaTimes,
  FaCalendarAlt,
  FaShoppingCart
} from "react-icons/fa";
import AuthModal from "./AuthModal";
import { Navigate,useNavigate } from "react-router-dom";
import {
  collection,
  getDocs
} from "firebase/firestore";

import { db } from "./FirebaseConfig";

function Header() {

  const [showSidebar, setShowSidebar] =
    useState(false);
const [showAuth, setShowAuth] =
  useState(false);
  const [categories, setCategories] =
    useState([]);
    const navigate = useNavigate();


  const normalize = (str) =>

    str
      ?.trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
      const [cartCount, setCartCount] = useState(0);

  const loadCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const totalQty = cart.reduce(
      (total, item) => total + item.qty,
      0
    );

    setCartCount(totalQty);
  };

  useEffect(() => {
    loadCartCount();

    window.addEventListener("storage", loadCartCount);

    return () => {
      window.removeEventListener("storage", loadCartCount);
    };
  }, []);


  useEffect(() => {

    const fetchCategories = async () => {

      const snapshot = await getDocs(
        collection(db, "categories")
      );

      const data = snapshot.docs.map(
        (doc) => ({
          id: doc.id,
          ...doc.data(),
        })
      );

      setCategories(data);

    };

    fetchCategories();

  }, []);

  return (

    <header className="header">

      {/* TOP HEADER */}

      <div className="top-header">

        {/* MOBILE TOP ROW */}

        <div className="mobile-top-row">

          {/* MOBILE LEFT */}

          <div className="mobile-left">

            <button
              className="mobile-menu-btn"
              onClick={() =>
                setShowSidebar(true)
              }
            >

              <FaBars />

            </button>

            {/* LOGO */}

            <div className="logo">

              <FaShoppingBag
                className="shop-icon"
              />

              <span>
                ShopEase
              </span>

            </div>

          </div>

          {/* MOBILE CART */}

         <div className="header-icons">
           <Link to="/meetings" className="header-icon">
    <FaCalendarAlt />
  </Link>

 <Link
  to="#"
  className="mobile-cart-link"
  onClick={(e) => {
    e.preventDefault();

    if (!auth.currentUser) {
      setShowAuth(true);
      return;
    }

    navigate("/cart");
  }}
>
  <FaShoppingCart />

  {cartCount > 0 && (
    <span className="cart-badge">{cartCount}</span>
  )}
</Link>
<AuthModal

  show={showAuth}

  setShow={setShowAuth}
/>
      </div>
        </div>

        {/* SEARCH BAR */}

        <div className="search-bar">

          <input
            type="text"
            placeholder="Search products..."
          />

          <button>

            <FaSearch />

          </button>

        </div>

      </div>

      {/* MOBILE CATEGORY BADGES */}

      <div className="mobile-categories">

        {
          categories.map((category) => (

            <Link
  key={category.id}

  to={`/products/${normalize(category.name)}`}

  className="category-badge"
>

  {category.name}

</Link>

          ))
        }

      </div>

      <hr className="divider" />

      {/* DESKTOP NAV */}

      <nav className="desktop-nav">

        {/* DESKTOP HAMBURGER */}

        <button
          className="hamburger-btn desktop-hamburger"

          onClick={() =>
            setShowSidebar(true)
          }
        >

          <FaBars />

          <span>
            Categories
          </span>

        </button>

        <Link to="/">
          Home
        </Link>

        <Link to="/products">
          Products
        </Link>

        <Link to="/about">
          About
        </Link>

        <Link to="/contact">
          Contact
        </Link>

      </nav>

      {/* SIDEBAR */}

<div
  className={
    showSidebar
      ? "category-sidebar active"
      : "category-sidebar"
  }
>

  <div className="sidebar-header">

    <h3>

      {
        window.innerWidth <= 768
          ? "Menu"
          : "Categories"
      }

    </h3>

    <FaTimes
      className="close-btn"

      onClick={() =>
        setShowSidebar(false)
      }
    />

  </div>

  {/* MOBILE = NAV LINKS */}

  {
    window.innerWidth <= 768 ? (

      <>

        <Link
          to="/"
          onClick={() =>
            setShowSidebar(false)
          }
        >
          Home
        </Link>

        <Link
          to="/products"
          onClick={() =>
            setShowSidebar(false)
          }
        >
          Products
        </Link>

        <Link
          to="/about"
          onClick={() =>
            setShowSidebar(false)
          }
        >
          About
        </Link>

        <Link
          to="/contact"
          onClick={() =>
            setShowSidebar(false)
          }
        >
          Contact
        </Link>

      </>

    ) : (

      /* DESKTOP = CATEGORIES */

      categories.map((cat) => (

        <Link
          key={cat.id}

          to={`/products/${normalize(cat.name)}`}

          className="sidebar-category"

          onClick={() =>
            setShowSidebar(false)
          }
        >

          {cat.name}

        </Link>

      ))

    )
  }

</div>
{/* OVERLAY */}

{
  showSidebar && (

    <div
      className="sidebar-overlay"

      onClick={() =>
        setShowSidebar(false)
      }
    ></div>

  )
}

    </header>
  );
}

export default Header;