import { useState } from "react";
import ResumeBuilder from "./pages/ResumeBuilder";
import Login from "./pages/Login";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] =
    useState(
      localStorage.getItem(
        "isLoggedIn"
      ) === "true"
    );

  return (
    <>
      {isLoggedIn ? (
        <ResumeBuilder />
      ) : (
        <Login
          onLogin={() =>
            setIsLoggedIn(true)
          }
        />
      )}
    </>
  );
}

export default App;