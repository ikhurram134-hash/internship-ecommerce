import React, {
  useEffect,
  useState
} from "react";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

import { db } from "./FirebaseConfig";

import filterConfig from "./filterConfig";

function AdminDashboard() {

  const [products, setProducts] =
    useState([]);
    const [categories, setCategories] =
  useState([]);
  const normalize = (str) =>

  str
    ?.trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const [dealProducts, setDealProducts] =
    useState([]);

  const [featuredCategories,
    setFeaturedCategories] =
    useState([]);

  const [editingId, setEditingId] =
    useState(null);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [activeSection,
    setActiveSection] =
    useState("products");

  const [filterFields,
    setFilterFields] =

    useState([
      {
        key: "",
        value: "",
      },
    ]);

  const [formData, setFormData] =
    useState({

      name: "",

      description: "",

      price: "",

      discount: "",

      image: "",


      category: "",

      categoryId: "",

      stock: "",
    });

  /* FETCH */

  const fetchData = async () => {

    const productSnap =
      await getDocs(
        collection(db, "products")
      );

    const dealSnap =
      await getDocs(
        collection(db, "deals")
      );

    const featuredSnap =
      await getDocs(
        collection(
          db,
          "featuredcategory"
        )
      );

    const productData =
      productSnap.docs.map(
        (doc) => ({
          id: doc.id,
          ...doc.data(),
        })
      );

    const dealsData =
      dealSnap.docs.map(
        (doc) => ({
          id: doc.id,
          ...doc.data(),
        })
      );

    const featuredData =
      featuredSnap.docs.map(
        (doc) => ({
          id: doc.id,
          ...doc.data(),
        })
      );

    setProducts(productData);

    setDealProducts(dealsData);

    setFeaturedCategories(
      featuredData
    );
  };

  useEffect(() => {

    fetchData();

  }, []);

  /* INPUT */
  
useEffect(() => {

  const fetchCategories =
    async () => {

    const snapshot =
      await getDocs(

        collection(
          db,
          "categories"
        )
      );

    const data =
      snapshot.docs.map(
        (doc) => ({

          id: doc.id,

          ...doc.data(),
        })
      );

    setCategories(data);
  };

  fetchCategories();

}, []);
  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;

    setFormData({

      ...formData,

      [name]: value,
    });
  };

  /* FILTERS */

  const handleFilterChange = (

    index,
    field,
    value

  ) => {

    const updatedFields =

      [...filterFields];

    updatedFields[index][field] =
      value;

    setFilterFields(
      updatedFields
    );
  };

  const addNewFilterRow = () => {

    setFilterFields([

      ...filterFields,

      {
        key: "",
        value: "",
      },
    ]);
  };

  const removeFilterRow = (
    index
  ) => {

    const updatedFields =

      filterFields.filter(
        (_, i) => i !== index
      );

    setFilterFields(
      updatedFields
    );
  };

  /* RESET */

  const resetForm = () => {

    setFormData({

      name: "",

      description: "",

      price: "",

      discount: "",

      image: "",


      category: "",

      categoryId: "",

      stock: "",
    });

    setFilterFields([
      {
        key: "",
        value: "",
      },
    ]);

    setEditingId(null);
  };

  /* ADD */

  const addProduct = async (e) => {

    e.preventDefault();

    try {

      const dynamicFilters = {};

      filterFields.forEach(
        (item) => {

        if (
          item.key &&
          item.value
        ) {

          dynamicFilters[
            item.key
          ] = item.value;
        }
      });

      await addDoc(

        collection(
          db,
          "products"
        ),

        {
          ...formData,

          ...dynamicFilters,

          price:
            Number(
              formData.price
            ),

          discount:
            Number(
              formData.discount
            ),

          stock:
            Number(
              formData.stock
            ),
        }
      );

      alert("Product Added");

      resetForm();

      fetchData();

    } catch (error) {

      console.log(error);
    }
  };

  /* DELETE */

  const deleteProduct =
    async (id) => {

    await deleteDoc(
      doc(
        db,
        "products",
        id
      )
    );

    fetchData();
  };

  /* EDIT */

  const editProduct = (product) => {

  setEditingId(product.id);

  setFormData({

    name:
      product.name || "",

    description:
      product.description || "",

    price:
      product.price || "",

    discount:
      product.discount || "",

    image:
      product.image || "",

    category:
      product.category || "",

    categoryId:
      product.categoryId || "",

    stock:
      product.stock || "",
  });

  const reservedFields = [

    "id",

    "name",

    "description",

    "price",

    "discount",

    "image",

    "category",

    "categoryId",

    "stock",

    "order",

    "rating",

    "createdAt",

    "featured",

    "deal",
  ];

  const extractedFilters =

    Object.entries(product)

      .filter(

        ([key]) =>

          !reservedFields.includes(
            key
          )
      )

      .map(([key, value]) => ({

        key,

        value,
      }));

  setFilterFields(

    extractedFilters.length

      ? extractedFilters

      : [
          {
            key: "",
            value: "",
          },
        ]
  );

  window.scrollTo({

    top: 0,

    behavior: "smooth",
  });
};

  /* UPDATE */

  const updateProduct =
    async (e) => {

    e.preventDefault();

    try {

      const dynamicFilters = {};

      filterFields.forEach(
        (item) => {

        if (
          item.key &&
          item.value
        ) {

          dynamicFilters[
            item.key
          ] = item.value;
        }
      });

      const productRef = doc(

        db,
        "products",
        editingId
      );

      await updateDoc(

        productRef,

        {
          ...formData,

          ...dynamicFilters,

          price:
            Number(
              formData.price
            ),

          discount:
            Number(
              formData.discount
            ),

          stock:
            Number(
              formData.stock
            ),
        }
      );

      alert("Updated");

      resetForm();

      fetchData();

    } catch (error) {

      console.log(error);
    }
  };

  /* SEARCH */

  const filteredProducts =

    products.filter((item) =>

      item.name
        ?.toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );
const currentCategoryName =

  categories.find(

    (cat) =>

      cat.id ===
      formData.categoryId

  )?.name
    ?.trim()
    .toLowerCase();
  return (

    <div className="admin-page">

      {/* SIDEBAR */}

      <div className="admin-sidebar">

        <h2>
          Admin
        </h2>

        <button
          onClick={() =>
            setActiveSection(
              "products"
            )
          }
        >
          Products
        </button>

        <button
          onClick={() =>
            setActiveSection(
              "deals"
            )
          }
        >
          Deals
        </button>

        <button
          onClick={() =>
            setActiveSection(
              "featured"
            )
          }
        >
          Featured Categories
        </button>

      </div>

      {/* CONTENT */}

      <div className="admin-content">

        {/* FORM */}

        {
          activeSection ===
            "products" && (

          <>

            <form
              className="admin-form"

              onSubmit={
                editingId
                  ? updateProduct
                  : addProduct
              }
            >

              <input
                type="text"
                name="name"
                placeholder="Product Name"

                value={formData.name}

                onChange={
                  handleChange
                }
              />

              {/* CATEGORY ID */}

<input
  type="text"
  name="categoryId"
  placeholder="Category ID"

  value={
    formData.categoryId || ""
  }

  onChange={handleChange}
/>

{/* CATEGORY NAME AUTO */}

<input
  type="text"
  placeholder="Category Name"

  value={

    categories.find(

      (cat) =>

        cat.id ===
        formData.categoryId

    )?.name || ""
  }

  readOnly
/>

             

              <input
                type="text"
                name="brand"
                placeholder="Brand"

                value={
                  formData.brand
                }

                onChange={
                  handleChange
                }
              />

              <input
                type="number"
                name="price"
                placeholder="Price"

                value={
                  formData.price
                }

                onChange={
                  handleChange
                }
              />

              <input
                type="number"
                name="discount"
                placeholder="Discount"

                value={
                  formData.discount
                }

                onChange={
                  handleChange
                }
              />

              <input
                type="number"
                name="stock"
                placeholder="Stock"

                value={
                  formData.stock
                }

                onChange={
                  handleChange
                }
              />

              <input
                type="text"
                name="image"
                placeholder="Image URL"

                value={
                  formData.image
                }

                onChange={
                  handleChange
                }
              />

              <textarea
                name="description"
                placeholder="Description"

                value={
                  formData.description
                }

                onChange={
                  handleChange
                }
              />

              {/* FILTERS */}

              {
                filterFields.map(
                  (
                    field,
                    index
                  ) => (

                  <div
                    key={index}
                    className="dynamic-filter-row"
                  >

                    <select

                      value={
                        field.key
                      }

                      onChange={(
                        e
                      ) =>

                        handleFilterChange(

                          index,

                          "key",

                          e.target.value
                        )
                      }
                    >

                      <option value="">
                        Select Filter
                      </option>

                      {
                       Object.keys(

  filterConfig[

    normalize(

      categories.find(

        (cat) =>

          cat.id ===
          formData.categoryId

      )?.name
    )

  ] || {}

)

                        .filter(
                          (
                            key
                          ) =>

                            filterConfig[

    normalize(

      categories.find(

        (cat) =>

          cat.id ===
          formData.categoryId

      )?.name
    )

  ][
                              key
                            ] !==
                            true
                        )

                        .map(
                          (
                            key
                          ) => (

                          <option
                            key={
                              key
                            }

                            value={
                              key
                            }
                          >

                            {key}

                          </option>
                        ))
                      }

                    </select>

                    <input
                      type="text"
                      placeholder="Filter Value"

                      value={
                        field.value
                      }

                      onChange={(
                        e
                      ) =>

                        handleFilterChange(

                          index,

                          "value",

                          e.target.value
                        )
                      }
                    />

                    <button
                      type="button"

                      onClick={
                        addNewFilterRow
                      }
                    >

                      +

                    </button>

                    {
                      filterFields.length >
                        1 && (

                        <button
                          type="button"

                          onClick={() =>
                            removeFilterRow(
                              index
                            )
                          }
                        >

                          ×

                        </button>
                      )
                    }

                  </div>
                ))
              }

              <button
                type="submit"
              >

                {
                  editingId

                    ? "Update Product"

                    : "Add Product"
                }

              </button>

            </form>

            {/* SEARCH */}

            <div className="admin-search">

              <input
                type="text"
                placeholder="Search product..."

                value={searchTerm}

                onChange={(e) =>
                  setSearchTerm(
                    e.target.value
                  )
                }
              />

            </div>

            {/* PRODUCTS */}

            <div className="admin-products">

              {
                filteredProducts.map(
                  (
                    product
                  ) => (

                  <div
                    className="admin-product-card"

                    key={product.id}
                  >

                    <img
                      src={
                        product.image
                      }

                      alt={
                        product.name
                      }
                    />

                    <div className="admin-info">

                      <h3>
                        {
                          product.name
                        }
                      </h3>

                      <p>
                        {
                          product.description
                        }
                      </p>

                      <span>

                        $
                        {
                          product.price
                        }

                      </span>

                    </div>

                    <div className="admin-actions">

                      <button
                        className="edit-btn"

                        onClick={() =>
                          editProduct(
                            product
                          )
                        }
                      >

                        Edit

                      </button>

                      <button
                        className="delete-btn"

                        onClick={() =>
                          deleteProduct(
                            product.id
                          )
                        }
                      >

                        Delete

                      </button>

                    </div>

                  </div>
                ))
              }

            </div>

          </>
        )}

        {/* DEALS */}

        {
          activeSection ===
            "deals" && (

          <div className="admin-products">

            {
              dealProducts.map(
                (item) => (

                <div
                  className="admin-product-card"

                  key={item.id}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="admin-info">

                    <h3>
                      {item.name}
                    </h3>

                    <span>

                      $
                      {item.price}

                    </span>

                  </div>

                </div>
              ))
            }

          </div>
        )}

        {/* FEATURED */}

        {
          activeSection ===
            "featured" && (

          <div className="admin-products">

            {
              featuredCategories.map(
                (item) => (

                <div
                  className="admin-product-card"

                  key={item.id}
                >

                  <div className="admin-info">

                    <h3>
                      {
                        item.category
                      }
                    </h3>

                  </div>

                </div>
              ))
            }

          </div>
        )}

      </div>

    </div>
  );
}

export default AdminDashboard;

