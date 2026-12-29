import { useState } from "react";
import About from "./component/About";
import "./App.css";

const meals = [
  { name: "Jollof rice", price: "₦3,500", image: "/jollof.jpg" },
  { name: "Fried chicken", price: "₦4,000", image: "/fried chicken.jpg" }, 
  { name: "Pizza", price: "₦7,000", image: "/pizza.jpg" },
];


function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="container">
      <header>
        <b className="logo">QuickPlate</b>
        <nav>
          <button className={page === "home" ? "active" : ""} onClick={() => setPage("home")}>
            Home
          </button>
          <button className={page === "about" ? "active" : ""} onClick={() => setPage("about")}>
            About Us
          </button>
        </nav>
      </header>

      {page === "home" ? (
        <main>
          <h1>Hot food, delivered to your door</h1>
          <p>Choose a meal and we bring it to you.</p>
          <div className="grid">
            {meals.map((meal) => (
              <article key={meal.name}>
                <img src={meal.image} alt={meal.name} />
                <h2>{meal.name}</h2>
                <div className="row">
                  <span>{meal.price}</span>
                  <button type="button" className="cart">Add to cart</button>
                </div>
              </article>
            ))}
          </div>
        </main>
      ) : (
        <About />
      )}

    
    </div>
  );
}

export default App;
