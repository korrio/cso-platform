/* eslint-disable jsx-a11y/alt-text */

import Link from "next/link";

/* eslint-disable @next/next/no-img-element */
const Footer = () => {
  return (
    <div className="bg-[url('/footer-bg.png')] bg-no-repeat bg-bottom">
      <div className="py-20">
        <div className="container max-w-7xl px-5">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            <div className="grow shrink basis-0 flex-col justify-center items-center gap-2.5 inline-flex">
              <div className="h-16 relative">
                <img src="/partners-mega.png" />
              </div>
            </div>
            <div className="grow shrink basis-0 flex-col justify-center items-center gap-2.5 inline-flex">
              <div className="h-16 relative">
                <img src="/partners-hyper.png" />
              </div>
            </div>
            <div className="grow shrink basis-0 flex-col justify-center items-center gap-2.5 inline-flex">
              <div className="h-16 relative">
                <img src="/partners-ultra.png" />
              </div>
            </div>
            <div className="grow shrink basis-0 flex-col justify-center items-center gap-2.5 inline-flex">
              <div className="h-16 relative">
                <img src="/partners-ultimate.png" />
              </div>
            </div>
            <div className="grow shrink basis-0 flex-col justify-center items-center gap-2.5 inline-flex">
              <div className="h-16 relative">
                <img src="/partners-winner.png" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="pt-16 pb-8">
        <div className="container max-w-7xl flex flex-col px-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="col-span-3">
              <div className="w-[151px] relative pb-3">
                <Link href={"/"}>
                  <img src="/csologo.svg" alt="Company Logo" />
                </Link>
              </div>
              <div className="text-black text-xs font-normal leading-[18px]">
                <Link href={"tel:+6621280943"}>(+66)2-128-0943</Link>
              </div>
              <div className="text-black text-xs font-normal leading-[18px]">
                <Link href={"mailto:info@malariafreemekong.org"}>
                  info@malariafreemekong.org
                </Link>
              </div>
            </div>
            <div className="col-span-5">
              <div className="text-black text-xs font-black leading-[14.40px] pb-2">
                Sitemap
              </div>
              <div className="flex gap-4 flex-col md:flex-row">
                <div className="flex flex-col gap-2">
                  <Link
                    href={"/about-us"}
                    className="text-black text-xs font-normal underline leading-[14.40px]"
                  >
                    About us
                  </Link>
                </div>
                <div className="flex flex-col gap-2">
                  <Link
                    href={"/"}
                    className="text-black text-xs font-normal underline leading-[14.40px]"
                  >
                    Resources
                  </Link>
                  <Link
                    href={"/resources/tools"}
                    className="text-black text-[10px] font-light underline leading-[10px]"
                  >
                    Tool
                  </Link>{" "}
                  <Link
                    href={"/resources/reports"}
                    className="text-black text-[10px] font-light underline leading-[10px]"
                  >
                    Reports
                  </Link>
                  <Link
                    href={"/resources/reports"}
                    className="text-black text-[10px] font-light underline leading-[10px]"
                  >
                    Community Stories
                  </Link>
                </div>
                <div className="flex flex-col gap-2">
                  <Link
                    href={"/"}
                    className="text-black text-xs font-normal underline leading-[14.40px]"
                  >
                    News & Updates
                  </Link>
                </div>
                <div className="flex flex-col gap-2">
                  <Link
                    href={"/"}
                    className="text-black text-xs font-normal underline leading-[14.40px]"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container max-w-7xl flex items-center justify-between px-5 pt-8 flex-col md:flex-row">
          <div className="flex items-center gap-4 flex-col md:flex-row">
            <div className="text-[#121212] text-sm font-normal leading-tight">
              @ 2024 Health & Inclusiveness. All rights reserved.
            </div>
            <div className="flex flex-row gap-3">
              <div className="text-[#818285] text-xs font-light underline leading-[14.40px]">
                Privacy Notice
              </div>
              <div className="text-[#818285] text-xs font-light underline leading-[14.40px]">
                Cookie Setting
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-4 md:pt-0">
            <Link
              target="_blank"
              href={"https://www.facebook.com/Malariacsoplatformgms"}
            >
              <svg
                width="25"
                height="24"
                viewBox="0 0 25 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g id="icon / jam-icons / outline &#38; logos / facebook">
                  <path
                    id="Vector"
                    d="M9.39803 5.865V8.613H7.38403V11.973H9.39803V21.959H13.532V11.974H16.307C16.307 11.974 16.567 10.363 16.693 8.601H13.549V6.303C13.549 5.96 13.999 5.498 14.445 5.498H16.699V2H13.635C9.29503 2 9.39803 5.363 9.39803 5.865Z"
                    fill="#161313"
                  />
                </g>
              </svg>
            </Link>
            <Link target="_blank" href={"https://x.com/malariafreegms"}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g
                  id="11244080_x_twitter_elon-musk_twitter-new-logo_icon-1"
                  clipPath="url(#clip0_2076_9321)"
                >
                  <g id="Clip-path-group">
                    <mask
                      id="mask0_2076_9321"
                      style={{ maskType: "luminance" }}
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="16"
                      height="16"
                    >
                      <g id="clip0_1_2">
                        <path
                          id="Vector_5"
                          d="M16 0H0.352051V16H16V0Z"
                          fill="white"
                        />
                      </g>
                    </mask>
                    <g mask="url(#mask0_2076_9321)">
                      <g id="Group">
                        <path
                          id="Vector_6"
                          d="M9.66469 6.77143L15.49 0H14.1096L9.05147 5.87954L5.01158 0H0.352051L6.46116 8.8909L0.352051 15.9918H1.73254L7.07402 9.78279L11.3404 15.9918H16L9.66435 6.77143H9.66469ZM7.77393 8.96923L7.15495 8.0839L2.22994 1.03921H4.35029L8.32482 6.7245L8.9438 7.60983L14.1102 14.9998H11.9899L7.77393 8.96957V8.96923Z"
                          fill="black"
                        />
                      </g>
                    </g>
                  </g>
                </g>
                <defs>
                  <clipPath id="clip0_2076_9321">
                    <rect
                      width="15.6479"
                      height="16"
                      fill="white"
                      transform="translate(0.352051)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </Link>
            <Link
              target="_blank"
              href={"https://www.linkedin.com/company/71016027/"}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g id="icon-jam-icons-outline-logos-youtube">
                  <path
                    id="Vector"
                    d="M17.812 5.01711H6.145C3.855 5.01711 2 6.85211 2 9.11611V14.8841C2 17.1481 3.856 18.9841 6.145 18.9841H17.812C20.102 18.9841 21.957 17.1481 21.957 14.8841V9.11611C21.957 6.85211 20.101 5.01611 17.812 5.01611V5.01711ZM15.009 12.2801L9.552 14.8551C9.51872 14.8711 9.48192 14.8785 9.44503 14.8765C9.40815 14.8744 9.37237 14.8631 9.34103 14.8436C9.3097 14.824 9.28382 14.7968 9.2658 14.7646C9.24779 14.7323 9.23822 14.6961 9.238 14.6591V9.35011C9.23867 9.31299 9.24872 9.27663 9.26722 9.24444C9.28573 9.21224 9.31208 9.18526 9.34382 9.16599C9.37556 9.14673 9.41167 9.13581 9.44877 9.13425C9.48587 9.1327 9.52276 9.14057 9.556 9.15711L15.014 11.8921C15.0504 11.9102 15.0809 11.9383 15.102 11.9729C15.1232 12.0076 15.1341 12.0476 15.1336 12.0882C15.1331 12.1288 15.1211 12.1685 15.0991 12.2026C15.077 12.2367 15.0458 12.2639 15.009 12.2811V12.2801Z"
                    fill="#161313"
                  />
                </g>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
