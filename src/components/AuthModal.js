import React, {
  useState
} from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import {
    getDoc,
  doc,
  setDoc
} from "firebase/firestore";

import {
  auth,
  db
} from "./FirebaseConfig";

function AuthModal({

  show,
  setShow
}) {

  const [isLogin, setIsLogin] =
    useState(true);

  const [email, setEmail] =
    useState("");
    const [name, setName] = useState("");
    const navigate = useNavigate();

  const [password, setPassword] =
    useState("");

  if (!show) return null;

  // SIGNUP

  const handleSignup = async (e) => {

    e.preventDefault();

    try {

      const userCredential =

        await createUserWithEmailAndPassword(

          auth,
          email,
          password
        );
        

      const user =
        userCredential.user;

      // SAVE USER ROLE

     await setDoc(
  doc(db, "users", user.uid),
  {
    name: name,
    email: user.email,
    role: "user",
  }
);

      alert("Signup Success");

      setShow(false);

    } catch (error) {

      alert(error.message);
    }
  };
  
  

  // LOGIN

  const handleLogin = async (e) => {

  e.preventDefault();

  try {

    // LOGIN

    const userCredential =

      await signInWithEmailAndPassword(

        auth,
        email,
        password
      );

    const user =
      userCredential.user;

    // GET USER ROLE

    const snap = await getDoc(

      doc(db, "users", user.uid)
    );

    // ADMIN CHECK

    if (
      snap.exists() &&
      snap.data().role === "admin"
    ) {

      navigate("/admin");
    }

    alert("Login Success");

    setShow(false);

  } catch (error) {

    alert(error.message);
  }
};
  

  return (

    <div className="auth-overlay">

      <div className="auth-modal">

        {/* CLOSE */}

        <button
          className="close-auth"

          onClick={() =>
            setShow(false)
          }
        >

          ×

        </button>

        <h2>

          {
            isLogin
              ? "Login"
              : "Create Account"
          }

        </h2>

        <form
          onSubmit={
            isLogin
              ? handleLogin
              : handleSignup
          }
        >
          {!isLogin && (
  <input
    type="text"
    placeholder="Full Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
  />
)}

          <input
            type="email"
            placeholder="Email"

            value={email}

            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"

            value={password}

            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button type="submit">

            {
              isLogin
                ? "Login"
                : "Signup"
            }

          </button>

        </form>

        <p className="switch-auth">

          {
            isLogin
              ? "Don't have account?"
              : "Already have account?"
          }

          <span
            onClick={() =>
              setIsLogin(!isLogin)
            }
          >

            {
              isLogin
                ? " Signup"
                : " Login"
            }

          </span>

        </p>

      </div>

    </div>
  );
}

export default AuthModal;