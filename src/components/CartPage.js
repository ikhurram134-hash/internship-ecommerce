import React, { useEffect, useState } from "react";
import { BsThreeDotsVertical }
from "react-icons/bs";
function CartPage() {
  const [cartItems, setCartItems] = useState([]);

  // -----------------------------
  // LOAD CART
  // -----------------------------
  useEffect(() => {
    const storedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCartItems(storedCart);
  }, []);

  // -----------------------------
  // REMOVE ITEM
  // -----------------------------
  const removeItem = (id) => {
    const updated = cartItems.filter(
      (item) => item.id !== id
    );

    setCartItems(updated);

    localStorage.setItem(
      "cart",
      JSON.stringify(updated)
    );
  };

  // -----------------------------
  // UPDATE QTY
  // -----------------------------
  const updateQty = (id, qty) => {
    const updated = cartItems.map((item) =>
      item.id === id
        ? {
            ...item,
            qty,
          }
        : item
    );

    setCartItems(updated);

    localStorage.setItem(
      "cart",
      JSON.stringify(updated)
    );
  };

  // -----------------------------
  // TOTALS
  // -----------------------------
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.qty,
    0
  );

  const discount = 60;
  const tax = 14;

  const total =
    subtotal - discount + tax;

  return (
    <div className="cart-page">
      {/* LEFT SIDE */}
      <div className="cart-left">
        <h2 className="cart-title">
          My cart ({cartItems.length})
        </h2>

        {cartItems.map((item) => (
          <div
            className="cart-item"
            key={item.id}
          >
            {/* IMAGE */}
            <div className="cart-image">
              <img
                src={item.image}
                alt={item.name}
              />
            </div>

            {/* INFO */}
            <div className="cart-info">
              <h3>{item.name}</h3>

              <p>{item.description}</p>

              {/* DYNAMIC FIELDS */}
              <div className="cart-fields">
                {Object.entries(item)
                  .filter(
                    ([key]) =>
                      key !== "id" &&
                      key !== "name" &&
                      key !== "image" &&
                      key !== "description" &&
                      key !== "price" &&
                      key !== "stock" &&
                      key !== "order" &&
                      key !== "categoryId" &&
                      key !== "createdAt" &&
                      key !== "qty"
                  )
                  .slice(0, 3)
                  .map(([key, value]) => (
                    <span key={key}>
                      {key}:{" "}
                      {typeof value ===
                      "object"
                        ? ""
                        : String(value)}
                    </span>
                  ))}
              </div>

              <div className="cart-buttons">
                {/* DESKTOP BUTTONS */}
                <div className="desktop-cart-actions">
                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeItem(item.id)
                    }
                  >
                    Remove
                  </button>

                  <button className="save-btn">
                    Save for later
                  </button>
                </div>

                <div className="mobile-menu">

  <BsThreeDotsVertical />

  <div className="mobile-dropdown">
                    <button
                      onClick={() =>
                        removeItem(item.id)
                      }
                    >
                      Remove
                    </button>

                    <button>
                      Save for later
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="cart-right">
              <h3>${item.price}</h3>

              {/* DESKTOP SELECT */}
              <select
                className="desktop-qty"
                value={item.qty}
                onChange={(e) =>
                  updateQty(
                    item.id,
                    Number(e.target.value)
                  )
                }
              >
                {[1, 2, 3, 4, 5].map((q) => (
                  <option
                    key={q}
                    value={q}
                  >
                    Qty: {q}
                  </option>
                ))}
              </select>

              {/* MOBILE PLUS MINUS */}
              <div className="qty-controls">
                <button
                  onClick={() =>
                    updateQty(
                      item.id,
                      item.qty > 1
                        ? item.qty - 1
                        : 1
                    )
                  }
                >
                  −
                </button>

                <span>{item.qty}</span>

                <button
                  onClick={() =>
                    updateQty(
                      item.id,
                      item.qty + 1
                    )
                  }
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT SIDE */}
      <div className="cart-summary">
        {/* COUPON */}
        <div className="coupon-box">
          <p>Have a coupon?</p>

          <div className="coupon-input">
            <input
              type="text"
              placeholder="Add coupon"
            />

            <button>Apply</button>
          </div>
        </div>

        {/* SUMMARY */}
        <div className="summary-box">
          <div className="summary-row">
            <span>Subtotal:</span>

            <span>
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <div className="summary-row">
            <span>Discount:</span>

            <span className="green">
              -${discount}
            </span>
          </div>

          <div className="summary-row">
            <span>Tax:</span>

            <span className="red">
              +${tax}
            </span>
          </div>

          <hr />

          <div className="summary-total">
            <span>Total:</span>

            <strong>
              ${total.toFixed(2)}
            </strong>
          </div>

          <button className="checkout-btn">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;