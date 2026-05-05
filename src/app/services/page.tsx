import React from "react";
// import "./page.css";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";

export default function Services() {
  return (
    <div className="bg-gray-600 text-white">
      <section
        className="py-16 md:py-24 md:px-28 bg-black text-white dark:bg-gradient-liner dark:from-white/[4%] dark:to-transparent"
        id="services"
      >
        <div className="container">
          <div
            className="grid grid-cols-1 aos-init aos-animate"
            data-aos="fade-up"
          >
            <div className="text-center">
              <div className="inline-block">
                <p className="bg-purple-500 text-white text-sm font-semibold py-3 px-5 uppercase rounded-full flex items-center gap-2.5">
                  <span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M4.33454 9.58362C5.35965 9.83993 6.16007 10.6403 6.41638 11.6655L7.37875 15.5149C7.45002 15.8 7.70616 16 8 16C8.29384 16 8.54998 15.8 8.62125 15.5149L9.58362 11.6655C9.83993 10.6403 10.6403 9.83993 11.6655 9.58362L15.5149 8.62125C15.8 8.54998 16 8.29384 16 8C16 7.70616 15.8 7.45002 15.5149 7.37875L11.6655 6.41638C10.6403 6.16007 9.83993 5.35965 9.58362 4.33454L8.62125 0.485071C8.54998 0.199992 8.29384 0 8 0C7.70616 0 7.45002 0.199991 7.37875 0.485071L6.41638 4.33454C6.16007 5.35965 5.35965 6.16007 4.33454 6.41638L0.485071 7.37875C0.199992 7.45002 0 7.70616 0 8C0 8.29384 0.199991 8.54998 0.485071 8.62125L4.33454 9.58362Z"
                        fill="currentColor"
                      ></path>
                    </svg>
                  </span>
                  Services
                </p>
              </div>
              <h2 className="font-semibold text-[26px]/normal mt-7">
                Services I Offer
              </h2>
              <p className="mt-5 text-gray max-w-[708px] mx-auto">
                We craft digital, graphic and dimensional thinking, to create
                category leading brand experiences that have meaning .
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-14 gap-7">
            <div
              className="border-2 border-gray-200/20 p-7 space-y-5 bg-gradient-to-l from-white/10 to-transparent aos-init aos-animate"
              data-aos="fade-up"
            >
              <div>
                <img src="/UI:UX-design.svg" alt=""></img>
              </div>
              <h3 className="text-xl font-semibold">UI/UX Design</h3>
              <p className="text-gray-500">
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
              </p>
            </div>

            <div
              className="border-2 border-gray-200/20 p-7 space-y-5 bg-gradient-to-l from-white/10 to-transparent aos-init aos-animate"
              data-aos="fade-up"
            >
              <div>
                <img src="/graphic-design.svg" alt=""></img>
              </div>
              <h3 className="text-xl font-semibold">Graphic Design</h3>
              <p className="text-gray-500">
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
              </p>
            </div>

            <div
              className="border-2 border-gray-200/20 p-7 space-y-5 bg-gradient-to-l from-white/10 to-transparent aos-init aos-animate"
              data-aos="fade-up"
            >
              <div>
                <img src="/motion-design.svg" alt=""></img>
              </div>
              <h3 className="text-xl font-semibold">Motion Design</h3>
              <p className="text-gray-500">
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-24 px-28">
        <div className="">
          <div className="text-center">
            <div className="inline-block">
              <p className="bg-purple-500 text-white text-sm font-semibold py-3 px-5 uppercase rounded-full flex items-center gap-2.5">
                <span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4.33454 9.58362C5.35965 9.83993 6.16007 10.6403 6.41638 11.6655L7.37875 15.5149C7.45002 15.8 7.70616 16 8 16C8.29384 16 8.54998 15.8 8.62125 15.5149L9.58362 11.6655C9.83993 10.6403 10.6403 9.83993 11.6655 9.58362L15.5149 8.62125C15.8 8.54998 16 8.29384 16 8C16 7.70616 15.8 7.45002 15.5149 7.37875L11.6655 6.41638C10.6403 6.16007 9.83993 5.35965 9.58362 4.33454L8.62125 0.485071C8.54998 0.199992 8.29384 0 8 0C7.70616 0 7.45002 0.199991 7.37875 0.485071L6.41638 4.33454C6.16007 5.35965 5.35965 6.16007 4.33454 6.41638L0.485071 7.37875C0.199992 7.45002 0 7.70616 0 8C0 8.29384 0.199991 8.54998 0.485071 8.62125L4.33454 9.58362Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </span>
                life time
              </p>
            </div>
            <h2 className="font-semibold text-[26px]/normal mt-7">
              Education & Experience
            </h2>
            <p className="mt-5 text-gray max-w-[708px] mx-auto">
              Lorem Ipsum is simply dummy text of the printing.
            </p>
          </div>

          <div className="pt-20 pb-20">
            <Timeline position="alternate">
              {/* ---------------------------------------------------- Item ~ 1---------------------------------------------------- */}

              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <p className="pb-2 text-white font-bold text-[22px]">
                    February 2022
                  </p>
                  <div className="outline bg-black text-white rounded-2xl outline-[#01ffec] outline-2 shadow-[10px_10px_25px_#01ffec] hover:scale-105 hover:shadow-[0_0_25px_#01ffec]">
                    <div className="p-5 pr-10">
                      <h3 className="font-semibold pb-2 text-[20px]">
                        High school
                      </h3>
                      <p className="text-[16px] text-gray-400">
                        Ut facilisis orci arcu, vel faucibus ante dictum sit
                        amet. Aenean ullamcorper nibh in nisl fermentum commodo.
                        Etiam ut sem eget nisl volutpat vestibulum. Nullam
                        interdum maximus neque.
                      </p>
                    </div>
                  </div>
                </TimelineContent>
              </TimelineItem>

              {/* ---------------------------------------------------- Item ~ 2 ---------------------------------------------------- */}
              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="primary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <p className="pb-2 text-white font-bold text-[22px]">
                    February 2022
                  </p>
                  <div className="outline bg-black text-white rounded-2xl outline-[#01ffec] outline-2 shadow-[10px_10px_25px_#01ffec] hover:scale-105 hover:shadow-[0_0_25px_#01ffec]">
                    <div className="p-5 pr-10">
                      <h3 className="font-semibold pb-2 text-[20px]">
                        High school
                      </h3>
                      <p className="text-[16px] text-gray-400">
                        Ut facilisis orci arcu, vel faucibus ante dictum sit
                        amet. Aenean ullamcorper nibh in nisl fermentum commodo.
                        Etiam ut sem eget nisl volutpat vestibulum. Nullam
                        interdum maximus neque.
                      </p>
                    </div>
                  </div>
                </TimelineContent>
              </TimelineItem>

              {/* ---------------------------------------------------- Item ~ 3 ---------------------------------------------------- */}
              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="secondary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <p className="pb-2 text-white font-bold text-[22px]">
                    February 2022
                  </p>
                  <div className="outline bg-black text-white rounded-2xl outline-[#01ffec] outline-2 shadow-[10px_10px_25px_#01ffec] hover:scale-105 hover:shadow-[0_0_25px_#01ffec]">
                    <div className="p-5 pr-10">
                      <h3 className="font-semibold pb-2 text-[20px]">
                        High school
                      </h3>
                      <p className="text-[16px] text-gray-400">
                        Ut facilisis orci arcu, vel faucibus ante dictum sit
                        amet. Aenean ullamcorper nibh in nisl fermentum commodo.
                        Etiam ut sem eget nisl volutpat vestibulum. Nullam
                        interdum maximus neque.
                      </p>
                    </div>
                  </div>
                </TimelineContent>
              </TimelineItem>

              {/* ---------------------------------------------------- Item ~ 4 ---------------------------------------------------- */}
              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="secondary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <p className="pb-2 text-white font-bold text-[22px]">
                    February 2022
                  </p>
                  <div className="outline bg-black text-white rounded-2xl outline-[#01ffec] outline-2 shadow-[10px_10px_25px_#01ffec] hover:scale-105 hover:shadow-[0_0_25px_#01ffec]">
                    <div className="p-5 pr-10">
                      <h3 className="font-semibold pb-2 text-[20px]">
                        High school
                      </h3>
                      <p className="text-[16px] text-gray-400">
                        Ut facilisis orci arcu, vel faucibus ante dictum sit
                        amet. Aenean ullamcorper nibh in nisl fermentum commodo.
                        Etiam ut sem eget nisl volutpat vestibulum. Nullam
                        interdum maximus neque.
                      </p>
                    </div>
                  </div>
                </TimelineContent>
              </TimelineItem>
            </Timeline>

            {/* <div className="pl-[650px]">
              <img src="/experience.png"></img>
            </div> */}
            <Timeline position="alternate">
              {/* ---------------------------------------------------- Item ~ 1---------------------------------------------------- */}
              <div className="mr-[500px]"></div>
              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <div>
                    <img src="/experience.png"></img>
                  </div>
                </TimelineContent>
              </TimelineItem>

              {/* ---------------------------------------------------- Item ~ 2 ---------------------------------------------------- */}
              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="primary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <p className="pb-2 text-white font-bold text-[22px]">
                    February 2022
                  </p>
                  <div className="outline bg-black text-white rounded-2xl outline-[#01ffec] outline-2 shadow-[10px_10px_25px_#01ffec] hover:scale-105 hover:shadow-[0_0_25px_#01ffec]">
                    <div className="p-5 pr-10">
                      <h3 className="font-semibold pb-2 text-[20px]">
                        High school
                      </h3>
                      <p className="text-[16px] text-gray-400">
                        Ut facilisis orci arcu, vel faucibus ante dictum sit
                        amet. Aenean ullamcorper nibh in nisl fermentum commodo.
                        Etiam ut sem eget nisl volutpat vestibulum. Nullam
                        interdum maximus neque.
                      </p>
                    </div>
                  </div>
                </TimelineContent>
              </TimelineItem>

              {/* ---------------------------------------------------- Item ~ 3 ---------------------------------------------------- */}
              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="secondary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <p className="pb-2 text-white font-bold text-[22px]">
                    February 2022
                  </p>
                  <div className="outline bg-black text-white rounded-2xl outline-[#01ffec] outline-2 shadow-[10px_10px_25px_#01ffec] hover:scale-105 hover:shadow-[0_0_25px_#01ffec]">
                    <div className="p-5 pr-10">
                      <h3 className="font-semibold pb-2 text-[20px]">
                        High school
                      </h3>
                      <p className="text-[16px] text-gray-400">
                        Ut facilisis orci arcu, vel faucibus ante dictum sit
                        amet. Aenean ullamcorper nibh in nisl fermentum commodo.
                        Etiam ut sem eget nisl volutpat vestibulum. Nullam
                        interdum maximus neque.
                      </p>
                    </div>
                  </div>
                </TimelineContent>
              </TimelineItem>

              {/* ---------------------------------------------------- Item ~ 4 ---------------------------------------------------- */}
              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="secondary" />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <p className="pb-2 text-white font-bold text-[22px]">
                    February 2022
                  </p>
                  <div className="outline bg-black text-white rounded-2xl outline-[#01ffec] outline-2 shadow-[10px_10px_25px_#01ffec] hover:scale-105 hover:shadow-[0_0_25px_#01ffec]">
                    <div className="p-5 pr-10">
                      <h3 className="font-semibold pb-2 text-[20px]">
                        High school
                      </h3>
                      <p className="text-[16px] text-gray-400">
                        Ut facilisis orci arcu, vel faucibus ante dictum sit
                        amet. Aenean ullamcorper nibh in nisl fermentum commodo.
                        Etiam ut sem eget nisl volutpat vestibulum. Nullam
                        interdum maximus neque.
                      </p>
                    </div>
                  </div>
                </TimelineContent>
              </TimelineItem>
            </Timeline>
          </div>
        </div>
      </section>
    </div>
  );
}
