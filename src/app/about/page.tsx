import React from "react";

export default function About() {
  return (
    <section className="pt-[100] border-t-2 pb-32 ">
      <div className="mx-32">
        <div>
          <div className="">
            <p className="bg-purple-500 text-white font-semibold text-sm py-3 px-5 uppercase rounded-full items-center gap-2.5 inline-block">
              ABOUT ME
            </p>
            <h2 className="font-semibold text-[26px] pt-5">
              Hi!! I'm Bhavin Suthar
            </h2>
            <p className="text-gray-500 py-7">
              I'm Passionate and results-driven UI/UX designer with seven years
              of experience in crafting intuitive and visually appealing user
              experiences. Skilled in user research, wireframing, prototyping,
              and usability testing. Strong collaborator and advocate for
              user-centered design. Seeking new opportunities to create
              impactful digital products.
            </p>
            <div className="flex gap-7">
              <div>
                <p className="text-gray ">Contact</p>
                <p className="whitespace-nowrap font-semibold">
                  bhavins1102@gmail.com
                </p>
              </div>

              <div>
                <p className="text-gray ">Phone</p>
                <p className="whitespace-nowrap font-semibold">
                  +91 9327239923
                </p>
              </div>

              <div>
                <p className="text-gray ">Date of Birth</p>
                <p className="whitespace-nowrap font-semibold">
                  Octomber 11, 2002
                </p>
              </div>

              <div>
                <p className="text-gray ">Spoken Languages</p>
                <p className="whitespace-nowrap font-semibold">
                  English - Hindi - Gujarati
                </p>
              </div>

              <div>
                <p className="text-gray ">Interest</p>
                <p className="whitespace-nowrap font-semibold">
                  Reading, Music, Travelling
                </p>
              </div>

              <div>
                <p className="text-gray ">Social Media</p>
                <ul className="flex flex-wrap space-x-5 whitespace-nowrap">
                  <li className="shrink-0">
                    <img src="/figma.png" className="h-6 w-6"></img>
                  </li>

                  <li className="shrink-0">
                    <img src="/discord.png" className="h-6 w-6"></img>
                  </li>

                  <li className="shrink-0">
                    <img src="/linkedin.png" className="h-6 w-6"></img>
                  </li>

                  <li className="shrink-0">
                    <img src="/twitter.png" className="h-5 w-5"></img>
                  </li>
                </ul>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
