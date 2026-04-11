import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroBg from "../assets/hero-bg-5.png";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedSection() {
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const bgRef = useRef(null);
  const containerRef = useRef(null); // one trigger for all

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%",
        scrub: true,
      },
    });

    tl.to(bgRef.current, { scale: 1.2, ease: "steps(12)" }, 0);
    tl.to(topRef.current, { yPercent: -100, ease: "steps(12)" }, 0);
    tl.to(bottomRef.current, { yPercent: 100, ease: "steps(12)" }, 0);
  }, []);

  return (
    <>
      <section className="h-[400vh] bg-neutral-800">
        {/* Sticky Container */}
        <div
          ref={containerRef}
          className="CONTAINER h-screen sticky top-0 z-10 bg"
        >
          {/* Top Section */}
          <div
            ref={topRef}
            className="w-full h-1/2 bg-[#271E20] flex justify-center items-center overflow-hidden transition-transform duration-300"
          >
            <h1 className="text-[27vw] relative top-[55%] text-[#D6C4BA] font-[Galgo-Bold]">
              SUYASH
            </h1>
          </div>

          {/* Bottom Section */}
          <div
            ref={bottomRef}
            className="w-full h-1/2 bg-[#271E20] flex justify-center items-center overflow-hidden transition-transform duration-300"
          >
            <h1 className="text-[27vw] relative bottom-[45%] text-[#D6C4BA] font-[Galgo-Bold]">
              SUYASH
            </h1>

            <div className="absolute bottom-8 flex justify-between h-8 text-[#D6C4BA] w-full px-8 text-[0.7vw] font-[Galgo-SemiBold]">
  {/* Instagram Link */}
  <div className="INSTA-CONTAINER mt-2 overflow-hidden cursor-pointer h-4 ">
    <a
      href="https://www.instagram.com/suyash_1354?igsh=MnMyY2xheHAybjV5" // Replace with your actual username
      target="_blank"
      rel="noopener noreferrer"
    >
      <motion.div
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        whileHover={{ y: -20 }}
      >
        <h4>INSTAGRAM</h4>
        <h4>INSTAGRAM</h4>
      </motion.div>
    </a>
  </div>

  {/* Center Text */}
  <div className="text-center leading-4">
    <h4>
      Creativity isn’t just part of my process  it’s my default setting.
      <br />
      Every pixel, every line of code, tells a story I’m proud to shape.
    </h4>
  </div>

  {/* LinkedIn Link */}
  <div className="LINKDIN-CONTAINER mt-2 overflow-hidden cursor-pointer h-4 ">
    <a
      href="https://www.linkedin.com/in/suyashpatil13/" // Replace with your actual LinkedIn
      target="_blank"
      rel="noopener noreferrer"
    >
      <motion.div
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        whileHover={{ y: -20 }}
      >
        <h4>LINKEDIN</h4>
        <h4>LINKEDIN</h4>
      </motion.div>
    </a>
  </div>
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
