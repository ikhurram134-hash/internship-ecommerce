import React, {
  useEffect,
  useState
} from "react";
import { auth } from "./FirebaseConfig";
import AuthModal from "./AuthModal";
import {
  useParams
} from "react-router-dom";

import {
  doc,
  getDoc
} from "firebase/firestore";

import { db } from "./FirebaseConfig";

function ProductDetails() {
const [showAuth, setShowAuth] =
  useState(false);
  const { id } = useParams();
  
  const addToCart = (product) => {

  const existingCart =
    JSON.parse(
      localStorage.getItem("cart")
    ) || [];
    

  const alreadyExists =
    existingCart.find(
      (item) => item.id === product.id
    );

  if (alreadyExists) {

    alreadyExists.qty += 1;

  } else {

    existingCart.push({
      ...product,
      qty:1
    });

  }

  localStorage.setItem(
    "cart",
    JSON.stringify(existingCart)
  );

};

  const [product, setProduct] =
    useState(null);

  useEffect(() => {

    const fetchProduct = async () => {

      const docRef = doc(
        db,
        "products",
        id
      );

      const snapshot =
        await getDoc(docRef);

      if (snapshot.exists()) {

        setProduct({
          id: snapshot.id,
          ...snapshot.data(),
        });

      }

    };

    fetchProduct();

  }, [id]);

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (

    <div className="details-page">

      {/* LEFT IMAGE */}

      <div className="details-image">

        <img
          src={product.image}
          alt={product.name}
        />

      </div>

      {/* RIGHT CONTENT */}

      <div className="details-content">

        <span className="stock">
          ✓ In stock
        </span>

        <h1>
          {product.name}
        </h1>
        
<p className="details-description">

          {product.description}

        </p>
        <div className="details-rating">

          ★★★★★
          <span> 4.8</span>

        </div>

        {/* PRICE */}

        <div className="details-price-row">

          <div className="price-box active">

            <h3>
              ${product.price}
            </h3>

            <p>
              Retail Price
            </p>

          </div>

          <div className="price-box">

            <h3>
              ${product.price - 20}
            </h3>

            <p>
              Bulk Price
            </p>

          </div>

        </div>

        {/* PRODUCT FIELDS */}

        <div className="product-fields">

          {
            Object.entries(product)

              .filter(
                ([key]) =>
                  ![
                    "id",
                    "image",
                    "name",
                    "categoryId",
                    "category",
                    "order",
                    "description",
                    "price",
                    "stock",
                    "createdAt"
                    
                  ].includes(key)
              )

              .map(([key, value]) => (

                <div
                  className="field-row"
                  key={key}
                >

                  <span className="field-name">
                    {key}
                  </span>
<span className="field-value">

  {
    typeof value === "object"

      ? value?.toDate?.()
          ?.toLocaleDateString()

      : value
  }

</span>
                 

                </div>

              ))
          }

        </div>

        {/* DESCRIPTION */}

        <button
  className="add-cart-btn"

  onClick={(e) => {

    e.stopPropagation();

    // NOT LOGGED IN

    if (!auth.currentUser) {

      setShowAuth(true);

      return;
    }

    // LOGGED IN

    addToCart(product);

  }}
>
  Add to cart
</button>
<AuthModal

  show={showAuth}

  setShow={setShowAuth}
/>
      </div>

    </div>
    

  );

}

export default ProductDetails;