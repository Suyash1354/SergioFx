import { useEffect, useRef } from "react";
import heroBg from "../assets/hero-bg.jpg";
export default function AnimatedSection() {
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight * 2; // Since height is 300vh and sticky section is 100vh

      const progress = Math.min(scrollY / maxScroll, 1); // Clamp between 0 - 1

      // Translate both divs based on scroll progress
      if (topRef.current && bottomRef.current) {
        topRef.current.style.transform = `translateY(-${progress * 100}%)`;
        bottomRef.current.style.transform = `translateY(${progress * 100}%)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section className="h-[300vh] bg-neutral-800">
        <div className="h-screen sticky top-0">
          {/* Top part */}
          <div
            ref={topRef}
            className="TOP-PART w-full h-[50%] bg-amber-400 flex justify-center items-center overflow-hidden transition-transform duration-300"
          >
            <h1 className="text-[27vw] absolute top-[25%] font-[Galgo-Bold]">
              SUYASH
            </h1>
          </div>

          {/* Bottom part */}
          <div
            ref={bottomRef}
            className="BOTTOM-PART w-full h-[50%] flex justify-center items-center bg-amber-800 overflow-hidden transition-transform duration-300"
          >
            <h1 className="text-[27vw] absolute bottom-[25%] text-white font-[Galgo-Bold]">
              SUYASH
            </h1>

            <div className="absolute bottom-4 flex justify-between items-center w-full px-8 font-[Galgo-SemiBold] text-[0.7vw]">
              <h4>Instagram</h4>
              <div className="flex flex-col justify-center items-center">
                <h4 className="leading-4 text-center">
                  Creativity isn’t just part of my process—it’s my default
                  setting.
                  <br />
                  Every pixel, every line of code, tells a story I’m proud to
                  shape.
                </h4>
              </div>
              <h4>LinkedIn</h4>
            </div>
          </div>

          <div className="BEHIND-IMAGE w-full h-screen">
            <img
              className="w-full h-screen object-cover object-top"
              src={heroBg}
              alt=""
            />
          </div>
        </div>
      </section>

      <section className="h-screen"></section>
    </>
  );
}
