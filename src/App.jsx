// src/App.jsx
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import About from "./sections/About";
import Hero from "./sections/Hero";
import HireMe from "./sections/HireMe";
import More from "./sections/More";
import Projects from "./sections/Projects";
import Loader from "./components/Loader";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const images = Array.from(document.images);
    let loadedCount = 0;

    const finishLoading = () => {
      // Smooth fade-out effect
      const loader = document.getElementById("loader-bg");
      if (loader) {
        loader.classList.add("opacity-0");
        setTimeout(() => {
          setIsLoading(false);
        }, 700); // match the CSS transition duration
      } else {
        setIsLoading(false);
      }
    };

    const checkIfDone = () => {
      loadedCount++;
      if (loadedCount === images.length) {
        setTimeout(finishLoading, 2000); // Artificial delay
      }
    };

    if (images.length === 0) {
      setTimeout(finishLoading, 2000);
    } else {
      images.forEach((img) => {
        if (img.complete) {
          checkIfDone();
        } else {
          img.onload = checkIfDone;
          img.onerror = checkIfDone;
        }
      });
    }
  }, []);

  return (
    <>
      {isLoading && <Loader />}
      <main className={`transition-opacity duration-700 ${isLoading ? "opacity-0" : "opacity-100"}`}>
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <More />
        <HireMe />
      </main>
    </>
  );
}

export default App;
