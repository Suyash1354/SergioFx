import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroBg from "../assets/hero-bg.jpg";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedSection() {
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const bgRef = useRef(null);
  const containerRef = useRef(null); // one trigger for all

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%",
        scrub: true,
      },
    });

    // Zoom the background
    tl.to(bgRef.current, { scale: 1.2, ease: "steps(12)" }, 0);
    tl.to(topRef.current, { yPercent: -100, ease: "steps(12)" }, 0);
    tl.to(bottomRef.current, { yPercent: 100, ease: "steps(12)" }, 0);
  }, []);

  return (
    <>
      <section className="h-[400vh] bg-neutral-800">
        {/* Sticky Container */}
        <div className="CONTAINER h-screen sticky top-0 z-10">
          {/* Top Section */}
          <div
            ref={topRef}
            className="w-full h-1/2 bg-[#FFE6E3] flex justify-center items-center overflow-hidden transition-transform duration-300"
          >
            <h1 className="text-[27vw] relative top-[55%] text-[#FE2726] font-[Galgo-Bold]">
              SUYASH
            </h1>
          </div>

          {/* Bottom Section */}
          <div
            ref={bottomRef}
            className="w-full h-1/2 bg-[#FFE6E3] flex justify-center items-center overflow-hidden transition-transform duration-300"
          >
            <h1 className="text-[27vw] relative bottom-[45%] text-[#FE2726] font-[Galgo-Bold]">
              SUYASH
            </h1>

            <div className="absolute bottom-4 flex justify-between text-[#FE2726] w-full px-8 text-[0.7vw] font-[Galgo-SemiBold]">
              <h4>Instagram</h4>
              <div className="text-center leading-4">
                <h4>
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
        </div>

        {/* Background Image */}
        <div className="fixed top-0 left-0 w-full h-screen z-[1] pointer-events-none overflow-hidden">
          <img
            ref={bgRef}
            src={heroBg}
            alt=""
            className="w-full h-full object-cover object-top transition-transform duration-300"
          />
        </div>
      </section>
    </>
  );
}
