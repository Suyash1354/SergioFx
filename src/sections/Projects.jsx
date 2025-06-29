import React from "react";
import ProjectImage from "./ProjectImage";
import Proj1 from "../assets/Proj1.png";
import Proj2 from "../assets/Proj2.png";
import Proj3 from "../assets/Proj3.png";

const Projects = () => {
  return (
    <div className="w-full h-[150vh] bg-[#271E20] text-[#D6C4BA] relative z-20">
      <div className="py-20 px-10 w-[30vw] h-[15%] flex flex-col justify-center">
        <h4 className="capitalize font-[HKGroteskWide-ExtraBold] text-[.8vw]">
          selected work
        </h4>
        <h1 className="font-[HKGroteskWide-SemiBold] text-[1vw] tracking-tighter">
          I'm not going to brag about myself. My projects will!
        </h1>
      </div>

      <div className="w-full h-[80%] flex flex-col">
        <div className="w-full h-[40%] px-6 gap-6 flex">
          <ProjectImage
            src={Proj1}
            text="SHOWCASE"
            link="https://zerocodegeass.netlify.app"
          />
          <ProjectImage
            src={Proj2}
            text="AGENCY"
            link="https://www.synx.ninja"
          />
        </div>
        <div className="w-full h-[50%] flex py-6 justify-center">
          <ProjectImage
            src={Proj3}
            text="PAPER PORTFOLIO"
            link="https://paperportfolioo.netlify.app"
          />
        </div>
      </div>
    </div>
  );
};

export default Projects;
