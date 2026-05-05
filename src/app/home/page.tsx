import React from "react";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import ContactPageOutlinedIcon from "@mui/icons-material/ContactPageOutlined";
import About from "../about/page";
import Services from "../services/page";

export default function Home() {
  return (
    <div>
      <div className="flex">
        <section>
          <div className="ml-28 mt-24 mr-28">
            <p className="text-orange-500 bg-orange-200 font-semibold text-lg inline-block p-2.5">
              HI!! I'm Bhavin Suthar
            </p>

            <h1 className="text-5xl font-bold pt-20">
              Frontend Dev. UI/UX
              <br /> Designer
            </h1>

            <p className="text-gray-400 py-10 max-w-[571px]">
              It has survived not only five centuries, but also the leap into
              electronic
              <br /> typesetting, remaining essentially unchanged.
            </p>

            <div className="flex space-x-5">
              <a
                className="text-center px-5 py-3 bg-black text-white mt- gap-2 inline-flex font-semibold outline outline-sky-400 hover:bg-emerald-400 rounded-lg"
                href="/contact"
                download="discord.png"
              >
                <PersonOutlinedIcon />
                Hire Me
              </a>

              <a
                className="text-center px-5 py-3 bg-white text-Black  gap-2 inline-flex font-semibold outline outline-blue-300 hover:bg-emerald-400 rounded-lg"
                href="/contact"
              >
                <ContactPageOutlinedIcon />
                Download CV
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-5 pt-12 md:pt-20 md:gap-12">
              <div className="space-y-3 text-center">
                <p
                  className="text-2xl font-semibold"
                  data-vanilla-counter=""
                  data-start-at="0"
                  data-end-at="180"
                  data-time="1000"
                  data-delay="0"
                  data-format="{}+"
                >
                  <span>180</span>+{" "}
                </p>{" "}
                <p className="text-gray">Worldwide Clients</p>
              </div>
              <div className="space-y-3 text-center">
                <p
                  className="text-2xl font-semibold"
                  data-vanilla-counter=""
                  data-start-at="0"
                  data-end-at="590"
                  data-time="1000"
                  data-delay="0"
                  data-format="{}+"
                >
                  <span>590</span>+{" "}
                </p>
                <p className="text-gray">Project Done</p>
              </div>
              <div className="space-y-3 text-center">
                <p
                  className="text-2xl font-semibold"
                  data-vanilla-counter=""
                  data-start-at="0"
                  data-end-at="12"
                  data-time="1000"
                  data-delay="0"
                  data-format="{}+"
                >
                  <span className="bg-linear-to-r from-cyan-500 to-blue-500">
                    12
                  </span>
                  +{" "}
                </p>
                <p className="text-gray">Years Experience</p>
              </div>
            </div>
          </div>
        </section>

        <section className="pl-">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 max-w-[1000px] pt-20 h-[732px] w-[741]">
            <p className="max-w-2xl mx-auto p text-5xl font-extrabold text-center text-transparent uppercase md:text-7xl lg:text-8xl bg-gradient-to-b from-white/70 bg-clip-text">
              Bhavin Suthar
            </p>
            <div>
              <img src="/my-image.png" className="-mt-24 pl-32"></img>
            </div>
          </div>
        </section>
      </div>
      <About/>
      <Services/>
    </div>
  );
}
