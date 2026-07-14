
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useEffect, useState } from "react";

import { collection, getDocs } from "firebase/firestore";
import { db } from "./FirebaseConfig";
import { Link } from "react-router-dom";
import AuthModal from "./AuthModal";

function Home() {

 const [categories, setCategories] = useState([]);
const [products, setProducts] = useState([]);
const [deals, setDeals] = useState([]);
const [featuredCategory, setFeaturedCategory] = useState([]);
const [showAuth, setShowAuth] =
  useState(false);

const firstSection = featuredCategory[0];
const secondSection = featuredCategory[1];

const firstProducts = firstSection
  ? products.filter((p) => p.categoryId === firstSection.categoryId)
  : [];
  const normalize = (str) =>

    str
      ?.trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  // FETCH CATEGORIES


const secondProducts = secondSection
  ? products.filter((p) => p.categoryId === secondSection.categoryId)
  : [];
  const categoryMap = {};

categories.forEach((cat) => {
  categoryMap[cat.id] = cat.name;
});

  useEffect(() => {

    const fetchData = async () => {

      // FETCH CATEGORIES
      const categorySnapshot = await getDocs(
        collection(db, "categories")
      );

      const categoryData = categorySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      setCategories(categoryData);


      // FETCH PRODUCTS
      const productSnapshot = await getDocs(
  collection(db, "products")
);

const productData = productSnapshot.docs.map((doc) => ({
  id: doc.id,
  ...doc.data()
}));

// SORT PRODUCTS BY ORDER
productData.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

setProducts(productData);

   const dealsSnapshot = await getDocs(
      collection(db, "deals")
    );

    const dealsData = dealsSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    setDeals(dealsData);

      const featuredSnapshot = await getDocs(
  collection(db, "featuredCategory")
);

const featuredData = featuredSnapshot.docs.map((doc) => ({
  id: doc.id,
  ...doc.data()
}));

// sort by order (0, 1, 2...)
featuredData.sort((a, b) => a.order - b.order);

setFeaturedCategory(featuredData);

  };

  fetchData();

}, []);
  return (
    <>

    {/* MOBILE CATEGORY BADGES */}




{/* HERO SECTION */}

<Container fluid className=" hero-container">

  <Row className="hero-row align-items-stretch">

    {/* DESKTOP CATEGORIES */}

    <Col
      lg={2}
      className="d-none d-lg-flex"
    >

      <div className="categories w-100">

        <ul className="list-unstyled mb-0">

          {
            categories.map((category) => (

              <li
                key={category.id}
                className="list"
              >
                {category.name}
              </li>

            ))
          }

        </ul>

      </div>

    </Col>


    {/* MAIN BANNER */}

    <Col
      xs={12}
      lg={8}
      className="d-flex"
    >

      <div className="hero-banner w-100">

        <h3>Latest trending</h3>

        <h1>Electronic items</h1>

        <button className="btn btn-light">
          Learn More
        </button>

      </div>

    </Col>


    {/* DESKTOP PROMO */}

    <Col
      lg={2}
      className="d-none d-lg-flex flex-column"
    >

     

  <div className="promo-wrapper w-100">

    <div className="promo-card mb-2 grey">

      <h6>

        Hi, User

      </h6>

      <button
        className="btn btn-primary btn-sm w-100 mb-2"

        onClick={() =>
          setShowAuth(true)
        }
      >

        Join Now

      </button>

      <button
        className="btn btn-outline-secondary btn-sm w-100"

        onClick={() =>
          setShowAuth(true)
        }
      >

        Log In

      </button>

    </div>

    

        <div className="promo-card orange mb-2">
          US $10 off with a new supplier
        </div>

        <div className="promo-card blue">
          Send quotes with supplier preferences
        </div>

      </div>

    </Col>

  </Row>

</Container>



      {/* DEALS SECTION */}

      <div className="deals-container">

        {/* LEFT DEAL BOX */}

        <div className="deal-box">

           <div className="deal-text">

    <h3>Deals and offers</h3>

    <p>Enjoy</p>

  </div>
          <div className="timer">

            <span>
              04
              <br />
              Days
            </span>

            <span>
              13
              <br />
              Hour
            </span>

            <span>
              34
              <br />
              Min
            </span>

          </div>

        </div>


        {/* PRODUCTS */}

        <div className="products">

  {
    deals.slice(0, 5).map((product) => (

      <div
        className="product-cards"
        key={product.id}
      >

        <img
          src={product.image}
          alt={product.name}
        />

        <p>{product.name}</p>

        <span>
          ${product.newPrice}
        </span>

      </div>

    ))
  }

</div>

      </div>



     <div className="main-container">

  {/* LEFT BANNER */}
  {/* LEFT BANNER */}
<div className="left-banner">

  <img
    src={firstSection?.imageUrl}
    alt="banner"
  />

  <h2 className="featured-title">
    {firstSection?.categoryName}
  </h2>

  <Link
  to={`/products/${normalize(firstSection?.categoryName)}`}
    className="shop-btn"
  >
    Source now
  </Link>

</div>
   {/* MOBILE TITLE */}
  <div className="mobile-featured-title">

    <h3>
      {firstSection?.categoryName}
    </h3>

  </div>

  {/* RIGHT GRID */}
  <div className="right-grid">

    {
      firstProducts.slice(0, 8).map((product) => (

        <div className="item" key={product.id}>

          <img src={product.image} alt={product.name} />

          <p>{product.name}</p>

          <span>
            From <br />
            USD {product.price}
          </span>

        </div>

      ))
    }

  </div>
  {/* MOBILE BUTTON */}

  <div className="mobile-shop-wrap">

    <Link
    to={`/products/${normalize(firstSection?.categoryName)}`}
    className="mobile-shop-btn"
  >
    Source now
  </Link>

  </div>


</div>


<div className="main-container">

  {/* LEFT BANNER */}
  {/* LEFT BANNER */}
<div className="left-banner">

  <img
    src={firstSection?.imageUrl}
    alt="banner"
  />

  <h2 className="featured-title">
    {secondSection?.categoryName}
  </h2>

  <Link
  to={`/products/${normalize(secondSection?.categoryName)}`}
    className="shop-btn"
  >
    Source now
  </Link>

</div>
 {/* MOBILE TITLE */}
  <div className="mobile-featured-title">

    <h3>
      {secondSection?.categoryName}
    </h3>

  </div>
  {/* RIGHT GRID */}
  <div className="right-grid">

    {
      secondProducts.slice(0, 8).map((product) => (

        <div className="item" key={product.id}>

          <img src={product.image} alt={product.name} />

          <p>{product.name}</p>

          <span>
            From <br />
            USD {product.price}
          </span>

        </div>

      ))
    }

  </div>
  {/* MOBILE BUTTON */}

  <div className="mobile-shop-wrap">

    <Link
    to={`/products/${normalize(secondSection?.categoryName)}`}
    className="mobile-shop-btn"
  >
    Source now
  </Link>

  </div>

</div>


<div className="hero-section">
  <Container>
    <Row className="w-100 mt-2">

      {/* LEFT */}
      <Col md={6} className="text-content">
       <h1
  style={{
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    fontSize: "2rem",
    lineHeight: "1.2",
    lineBreak: "auto"
  }}
>
  An easy way to send <br></br>requests to all suppliers
</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing <br></br>elit,
          sed do eiusmod tempor incididunt.
        </p>
      </Col>

      {/* RIGHT */}
      <Col md={5} className="ms-md-auto">

        <div className="form-card">
          <h5 style={{
    fontFamily: "'Inter', sans-serif",
          }}
    >
    Send quote to suppliers
    </h5>

          <Form>
            <Form.Control className="mb-4" placeholder="What item you need?" />
<Form.Control className="mb-4" as="textarea" rows={2} placeholder="Type more details" />
            <Row className="mb-4">
              <Col>
                <Form.Control placeholder="Quantity" />
              </Col>

              <Col >
                <Form.Select style={{ width: "100px" }}>
                  <option>Pcs</option>
                  <option>Kg</option>
                  <option>Box</option>
                </Form.Select>
              </Col>
            </Row>

            <Button className="w-40">Send inquiry</Button>
          </Form>
        </div>
      </Col>

    </Row>
  </Container>
</div>
<AuthModal

  show={showAuth}

  setShow={setShowAuth}
/>
  </>

  );
}

export default Home;