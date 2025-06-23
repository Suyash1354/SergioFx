import React from "react";




const About = () => {
  return (
    <div className="w-full h-[200vh] bg-[#1b1817] relative z-20 text-[#94200b] overflow-hidden ">
      <div className="CONTAINER flex flex-col gap-6 ">
        <div className="py-20 px-10 w-[30vw]">
          <h4 className=" capitalize  font-[HKGroteskWide-ExtraBold] text-[.7vw] ">About Suash patil</h4>
          <h1 className=" font-[HKGroteskWide-SemiBold] text-[1vw] ">
            Creative Web Developer & VFX Artist Bridging the gap between
            stunning visuals and seamless code, I craft immersive digital
            experiences. From concept to execution, I blend design, animation,
            and technology to bring ideas to life.
          </h1>
        </div>
      </div>

      <div className="SCROLLABLE-TEXT w-[400vw] h-[200vh] capitalize font-[Galgo-Bold] text-[30vw] flex flex-col leading-120   ">
        <div className="TXT-1 flex">
          <h1 className="-rotate-6">suyash patil - sergiofx</h1>
          <h1 className="-rotate-6">suyash patil - sergiofx</h1>
        </div>

        <div className="TXT-2 flex">
          <h1 className="-rotate-6">selected work 2025</h1>
          <h1 className="-rotate-6">selected work 2025</h1>
        </div>


        
      </div>
    </div>
  );
};

export default About;
