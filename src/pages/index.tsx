import MainLayout from "@/layouts/MainLayout";

export default function Home() {
  return (
    <MainLayout>
      <div className="bg-[url('/BGTableTop.jpg')] bg-no-repeat bg-top">
        <div className="h-[600px] py-16 flex items-center">
          <div className="container max-w-7xl px-5">
            <div className="h-[115px] relative">
              <div className="text-black text-[40px] font-extralight font-['Roboto'] leading-[48px]">
                CSO PLATFORM
              </div>
              <div className="text-black text-[64px] font-bold font-['Roboto'] leading-[76.80px]">
                Supporting Malaria free community
              </div>
            </div>
          </div>
        </div>
        <div className="container max-w-7xl px-5">
          <div className="grid grid-cols-1 md:grid-cols-4 md:gap-4">
            <div>
              <div
                className="flex pb-3 items-center gap-2 border-b mb-2"
                style={{ borderBottomColor: "#ffc50c" }}
              >
                <img className="w-4 h-4" src="/brand-bullet.svg" />
                <div className="text-black text-xl font-thin font-['Roboto']">
                  News and Update
                </div>
              </div>
              <div>
                <div className="flex-col justify-start items-start gap-3 inline-flex">
                  <div className="self-stretch flex-col justify-start items-start gap-2.5 flex">
                    <img
                      className="self-stretch h-[164px]"
                      src="https://via.placeholder.com/295x164"
                    />
                  </div>
                  <div className="self-stretch h-[60px] text-black text-xl font-medium font-['Roboto']">
                    Contrary to popular belief, Lorem Ipsum is not simply random
                    text
                  </div>
                  <div className="self-stretch text-[#818285] text-base font-normal font-['Roboto']">
                    4 Minutes .{" "}
                  </div>
                  <div className="self-stretch justify-between items-end inline-flex">
                    <div className="text-[#818285] text-sm font-normal font-['Roboto'] leading-[21px]">
                      June 24, 2024 .
                    </div>
                    <div className="text-[#0277b9] text-base font-normal font-['Roboto'] underline">
                      READ MORE
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-2">
              <div
                className="flex pb-3 items-center gap-2 border-b mb-2"
                style={{ borderBottomColor: "#0283cb" }}
              >
                <img className="w-4 h-4" src="/brand-bullet.svg" />
                <div className="text-black text-xl font-thin font-['Roboto']">
                  New Tools and Resources
                </div>
              </div>
              <div>
                <div className="pb-10 border-b border-[#ededed] flex-col justify-start items-start gap-3 inline-flex">
                  <img
                    className="self-stretch h-[341px]"
                    src="https://via.placeholder.com/610x341"
                  />
                  <div className="self-stretch text-[#013755] text-[32px] font-medium font-['Roboto'] leading-[38.40px]">
                    PREVENTION OF RE-ESTABLISHMENT (POR) WORKSHOP REPORT, 27
                    September 2023, Thailand
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div
                className="flex pb-3 items-center gap-2 border-b mb-2"
                style={{ borderBottomColor: "#60b706" }}
              >
                <img className="w-4 h-4" src="/brand-bullet.svg" />
                <div className="text-black text-xl font-thin font-['Roboto']">
                  New Report
                </div>
              </div>
              <div>
                <div className="flex-col justify-start items-start gap-3 inline-flex">
                  <div className="text-black text-[32px] font-medium font-['Roboto']">
                    Contrary to popular belief, Lorem Ipsum is not simply random
                    text
                  </div>
                  <div className="self-stretch text-[#818285] text-base font-normal font-['Roboto'] leading-normal">
                    4 Minutes .{" "}
                  </div>
                  <div className="self-stretch justify-between items-end inline-flex">
                    <div className="text-[#818285] text-sm font-normal font-['Roboto'] leading-[21px]">
                      June 24, 2024{" "}
                    </div>
                    <div className="text-[#0277b9] text-base font-normal font-['Roboto'] underline leading-normal">
                      READ MORE
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container max-w-7xl px-5 py-16">
          <div className="flex-col justify-start items-start gap-8 inline-flex relative">
            <div className="self-stretch h-[46px] flex-col justify-start items-center gap-2 flex">
              <h2 className="text-center text-[#21272a] text-[42px] font-bold font-['Roboto'] leading-[46.20px]">
                Bibendum amet at molestie mattis.
              </h2>
            </div>
            <p className="self-stretch text-center text-[#21272a] text-lg font-normal font-['Roboto'] leading-[25.20px]">
              Rhoncus morbi et augue nec, in id ullamcorper at sit. Condimentum
              sit nunc in eros scelerisque sed. Commodo in viverra nunc,
              ullamcorper ut. Non, amet, aliquet scelerisque nullam sagittis,
              pulvinar. Fermentum scelerisque sit consectetur hac mi. Mollis leo
              eleifend ultricies purus iaculis.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-12 w-full">
              <div className="col-span-3"></div>
              <div className="col-span-9">
                <img src="/map.svg" className="w-full" />
              </div>
            </div>
            <div className="absolute left-0 bottom-0 pl-5">
              <div className="grid grid-cols-2 w-[638px] opacity-70 gap-[5px]">
                <div className="w-[316.25px] p-4 bg-white border border-[#dde1e6] flex-col justify-start items-center gap-4 inline-flex">
                  <div className="self-stretch justify-start items-center gap-4 inline-flex">
                    <div className="w-12 h-12 bg-[#0283cb] justify-center items-center flex">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g id="icon / jam-icons / outline &#38; logos / smiley">
                          <path
                            id="Vector"
                            d="M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C14.1217 20 16.1566 19.1571 17.6569 17.6569C19.1571 16.1566 20 14.1217 20 12C20 9.87827 19.1571 7.84344 17.6569 6.34315C16.1566 4.84285 14.1217 4 12 4C9.87827 4 7.84344 4.84285 6.34315 6.34315C4.84285 7.84344 4 9.87827 4 12C4 14.1217 4.84285 16.1566 6.34315 17.6569C7.84344 19.1571 9.87827 20 12 20ZM8.08 15.394C8.02826 15.2732 8.00082 15.1434 7.99925 15.0119C7.99769 14.8805 8.02202 14.7501 8.07086 14.6281C8.11971 14.506 8.1921 14.3948 8.28392 14.3008C8.37574 14.2068 8.48518 14.1317 8.606 14.08C8.72682 14.0283 8.85664 14.0008 8.98806 13.9993C9.11948 13.9977 9.24992 14.022 9.37194 14.0709C9.49395 14.1197 9.60516 14.1921 9.69919 14.2839C9.79323 14.3757 9.86826 14.4852 9.92 14.606C10.0948 15.0127 10.385 15.3592 10.7547 15.6027C11.1244 15.8462 11.5573 15.976 12 15.976C12.4427 15.976 12.8756 15.8462 13.2453 15.6027C13.615 15.3592 13.9052 15.0127 14.08 14.606C14.1317 14.4852 14.2068 14.3757 14.3008 14.2839C14.3948 14.1921 14.506 14.1197 14.6281 14.0709C14.7501 14.022 14.8805 13.9977 15.0119 13.9993C15.1434 14.0008 15.2732 14.0283 15.394 14.08C15.5148 14.1317 15.6243 14.2068 15.7161 14.3008C15.8079 14.3948 15.8803 14.506 15.9291 14.6281C15.978 14.7501 16.0023 14.8805 16.0007 15.0119C15.9992 15.1434 15.9717 15.2732 15.92 15.394C15.5915 16.1615 15.0449 16.8156 14.3481 17.2753C13.6513 17.7351 12.8348 17.9801 12 17.9801C11.1652 17.9801 10.3487 17.7351 9.65189 17.2753C8.95506 16.8156 8.4085 16.1615 8.08 15.394ZM9 8C9.26522 8 9.51957 8.10536 9.70711 8.29289C9.89464 8.48043 10 8.73478 10 9V11C10 11.2652 9.89464 11.5196 9.70711 11.7071C9.51957 11.8946 9.26522 12 9 12C8.73478 12 8.48043 11.8946 8.29289 11.7071C8.10536 11.5196 8 11.2652 8 11V9C8 8.73478 8.10536 8.48043 8.29289 8.29289C8.48043 8.10536 8.73478 8 9 8ZM15 8C15.2652 8 15.5196 8.10536 15.7071 8.29289C15.8946 8.48043 16 8.73478 16 9V11C16 11.2652 15.8946 11.5196 15.7071 11.7071C15.5196 11.8946 15.2652 12 15 12C14.7348 12 14.4804 11.8946 14.2929 11.7071C14.1054 11.5196 14 11.2652 14 11V9C14 8.73478 14.1054 8.48043 14.2929 8.29289C14.4804 8.10536 14.7348 8 15 8Z"
                            fill="#E6F3FA"
                          />
                        </g>
                      </svg>
                    </div>
                    <div className="grow shrink basis-0 flex-col justify-start items-start inline-flex">
                      <div className="self-stretch justify-start items-center gap-2 inline-flex">
                        <div className="grow shrink basis-0 text-[#21272a] text-2xl font-bold font-['Roboto'] leading-relaxed">
                          250+
                        </div>
                      </div>
                      <div className="text-[#697077] text-base font-normal font-['Roboto'] leading-snug">
                        Happy customer
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-[316.25px] p-4 bg-white border border-[#dde1e6] flex-col justify-start items-center gap-4 inline-flex">
                  <div className="self-stretch justify-start items-center gap-4 inline-flex">
                    <div className="w-12 h-12 bg-[#dde1e6] justify-center items-center flex">
                      <svg
                        width="25"
                        height="24"
                        viewBox="0 0 25 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g id="icon / jam-icons / outline &#38; logos / files">
                          <path
                            id="Vector"
                            d="M9.25 17H5.25C4.71957 17 4.21086 16.7893 3.83579 16.4142C3.46071 16.0391 3.25 15.5304 3.25 15V4C3.25 3.46957 3.46071 2.96086 3.83579 2.58579C4.21086 2.21071 4.71957 2 5.25 2H13.25C13.7804 2 14.2891 2.21071 14.6642 2.58579C15.0393 2.96086 15.25 3.46957 15.25 4V7H18.25L21.25 10V20C21.25 20.5304 21.0393 21.0391 20.6642 21.4142C20.2891 21.7893 19.7804 22 19.25 22H11.25C10.7196 22 10.2109 21.7893 9.83579 21.4142C9.46071 21.0391 9.25 20.5304 9.25 20V17ZM9.25 15V9C9.25 8.46957 9.46071 7.96086 9.83579 7.58579C10.2109 7.21071 10.7196 7 11.25 7H13.25V4H5.25V15H9.25ZM17.422 9H11.25V20H19.25V10.828L17.422 9Z"
                            fill="#697077"
                          />
                        </g>
                      </svg>
                    </div>
                    <div className="grow shrink basis-0 flex-col justify-start items-start inline-flex">
                      <div className="self-stretch justify-start items-center gap-2 inline-flex">
                        <div className="grow shrink basis-0 text-[#21272a] text-2xl font-bold font-['Roboto'] leading-relaxed">
                          600+
                        </div>
                      </div>
                      <div className="text-[#697077] text-base font-normal font-['Roboto'] leading-snug">
                        Completed projects
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-[316.25px] p-4 bg-white border border-[#dde1e6] flex-col justify-start items-center gap-4 inline-flex">
                  <div className="self-stretch justify-start items-center gap-4 inline-flex">
                    <div className="w-12 h-12 bg-[#dde1e6] justify-center items-center flex">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g id="icon / jam-icons / outline &#38; logos / pizza-slice">
                          <path
                            id="Vector"
                            d="M6.2581 8.884L11.9701 18.977L17.5881 9.147C16.2581 9.042 14.8761 8.694 13.3461 8.155C12.9511 8.015 12.7481 7.984 12.5661 8.007C12.4121 8.027 10.8431 8.576 9.9231 8.809C8.7621 9.103 7.5391 9.126 6.2581 8.884ZM4.8481 6.394C6.5501 7.064 8.0721 7.214 9.4321 6.87C10.1701 6.683 11.9101 6.074 12.3151 6.023C12.8441 5.956 13.3451 6.033 14.0111 6.268C15.7851 6.894 17.3071 7.224 18.7141 7.177L19.6011 5.625C17.2001 4.54818 14.5975 3.99427 11.9661 4C9.35901 3.99449 6.78 4.5383 4.3971 5.596L4.8481 6.393V6.394ZM2.5421 4.268C5.45708 2.76982 8.68867 1.9921 11.9661 2C15.3281 2 18.5721 2.8 21.4621 4.306C21.5814 4.3682 21.687 4.45386 21.7725 4.55783C21.8579 4.66181 21.9215 4.78196 21.9594 4.9111C21.9973 5.04023 22.0088 5.17569 21.9931 5.30936C21.9774 5.44303 21.9349 5.57215 21.8681 5.689L12.8341 21.496C12.7464 21.6492 12.6197 21.7765 12.4668 21.8649C12.314 21.9533 12.1405 21.9996 11.9639 21.9992C11.7874 21.9988 11.6141 21.9516 11.4617 21.8626C11.3092 21.7735 11.1831 21.6456 11.0961 21.492L2.1301 5.65C2.06402 5.53292 2.02223 5.40371 2.00722 5.27011C1.99222 5.13651 2.00431 5.00125 2.04277 4.87242C2.08123 4.7436 2.14527 4.62385 2.23107 4.52035C2.31686 4.41684 2.42265 4.33169 2.5421 4.27V4.268ZM10.0001 12C9.73488 12 9.48053 11.8946 9.29299 11.7071C9.10546 11.5196 9.0001 11.2652 9.0001 11C9.0001 10.7348 9.10546 10.4804 9.29299 10.2929C9.48053 10.1054 9.73488 10 10.0001 10C10.2653 10 10.5197 10.1054 10.7072 10.2929C10.8947 10.4804 11.0001 10.7348 11.0001 11C11.0001 11.2652 10.8947 11.5196 10.7072 11.7071C10.5197 11.8946 10.2653 12 10.0001 12ZM13.0001 15C12.7349 15 12.4805 14.8946 12.293 14.7071C12.1055 14.5196 12.0001 14.2652 12.0001 14C12.0001 13.7348 12.1055 13.4804 12.293 13.2929C12.4805 13.1054 12.7349 13 13.0001 13C13.2653 13 13.5197 13.1054 13.7072 13.2929C13.8947 13.4804 14.0001 13.7348 14.0001 14C14.0001 14.2652 13.8947 14.5196 13.7072 14.7071C13.5197 14.8946 13.2653 15 13.0001 15Z"
                            fill="#697077"
                          />
                        </g>
                      </svg>
                    </div>
                    <div className="grow shrink basis-0 flex-col justify-start items-start inline-flex">
                      <div className="self-stretch justify-start items-center gap-2 inline-flex">
                        <div className="grow shrink basis-0 text-[#21272a] text-2xl font-bold font-['Roboto'] leading-relaxed">
                          1.8K+
                        </div>
                      </div>
                      <div className="text-[#697077] text-base font-normal font-['Roboto'] leading-snug">
                        Available Resources
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-[316.25px] p-4 bg-white border border-[#dde1e6] flex-col justify-start items-center gap-4 inline-flex">
                  <div className="self-stretch justify-start items-center gap-4 inline-flex">
                    <div className="w-12 h-12 bg-[#dde1e6] justify-center items-center flex">
                      <svg
                        width="25"
                        height="24"
                        viewBox="0 0 25 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g id="icon / jam-icons / outline &#38; logos / users">
                          <path
                            id="Vector"
                            d="M5.784 12.57C5.90695 12.5175 6.03916 12.4903 6.17283 12.4898C6.3065 12.4893 6.43891 12.5156 6.56223 12.5672C6.68555 12.6188 6.79728 12.6945 6.89082 12.79C6.98436 12.8855 7.0578 12.9988 7.10681 13.1231C7.15582 13.2475 7.1794 13.3804 7.17615 13.514C7.17291 13.6477 7.1429 13.7793 7.08792 13.9011C7.03293 14.023 6.95408 14.1325 6.85602 14.2234C6.75796 14.3142 6.64268 14.3845 6.517 14.43C5.84854 14.6934 5.27483 15.1519 4.8705 15.7458C4.46618 16.3397 4.24997 17.0415 4.25 17.76V19.5C4.25 19.7652 4.35536 20.0196 4.54289 20.2071C4.73043 20.3946 4.98478 20.5 5.25 20.5H13.25C13.5152 20.5 13.7696 20.3946 13.9571 20.2071C14.1446 20.0196 14.25 19.7652 14.25 19.5V17.853C14.2501 17.1115 14.0249 16.3874 13.6041 15.7768C13.1834 15.1662 12.587 14.6979 11.894 14.434C11.7675 14.3901 11.6512 14.3213 11.5518 14.2316C11.4524 14.1419 11.3721 14.0332 11.3155 13.9119C11.259 13.7905 11.2273 13.6591 11.2225 13.5253C11.2177 13.3916 11.2397 13.2582 11.2874 13.1331C11.3351 13.008 11.4074 12.8938 11.5 12.7972C11.5927 12.7006 11.7038 12.6235 11.8267 12.5706C11.9497 12.5177 12.082 12.4901 12.2159 12.4893C12.3498 12.4885 12.4824 12.5146 12.606 12.566C13.6776 12.9742 14.5999 13.6983 15.2506 14.6425C15.9014 15.5867 16.2499 16.7063 16.25 17.853V19.5C16.25 20.2956 15.9339 21.0587 15.3713 21.6213C14.8087 22.1839 14.0456 22.5 13.25 22.5H5.25C4.45435 22.5 3.69129 22.1839 3.12868 21.6213C2.56607 21.0587 2.25 20.2956 2.25 19.5V17.76C2.25014 16.6402 2.58728 15.5463 3.21756 14.6206C3.84785 13.695 4.7421 12.9805 5.784 12.57ZM9.25 2.5C10.3109 2.5 11.3283 2.92143 12.0784 3.67157C12.8286 4.42172 13.25 5.43913 13.25 6.5V8.5C13.25 9.56087 12.8286 10.5783 12.0784 11.3284C11.3283 12.0786 10.3109 12.5 9.25 12.5C8.18913 12.5 7.17172 12.0786 6.42157 11.3284C5.67143 10.5783 5.25 9.56087 5.25 8.5V6.5C5.25 5.43913 5.67143 4.42172 6.42157 3.67157C7.17172 2.92143 8.18913 2.5 9.25 2.5ZM9.25 4.5C8.71957 4.5 8.21086 4.71071 7.83579 5.08579C7.46071 5.46086 7.25 5.96957 7.25 6.5V8.5C7.25 9.03043 7.46071 9.53914 7.83579 9.91421C8.21086 10.2893 8.71957 10.5 9.25 10.5C9.78043 10.5 10.2891 10.2893 10.6642 9.91421C11.0393 9.53914 11.25 9.03043 11.25 8.5V6.5C11.25 5.96957 11.0393 5.46086 10.6642 5.08579C10.2891 4.71071 9.78043 4.5 9.25 4.5ZM18.25 21.5C17.9848 21.5 17.7304 21.3946 17.5429 21.2071C17.3554 21.0196 17.25 20.7652 17.25 20.5C17.25 20.2348 17.3554 19.9804 17.5429 19.7929C17.7304 19.6054 17.9848 19.5 18.25 19.5H19.25C19.5152 19.5 19.7696 19.3946 19.9571 19.2071C20.1446 19.0196 20.25 18.7652 20.25 18.5V16.662C20.25 15.9512 20.0263 15.2583 19.6106 14.6817C19.1949 14.105 18.6084 13.6738 17.934 13.449C17.8094 13.4075 17.6941 13.3419 17.5949 13.2558C17.4956 13.1698 17.4143 13.0651 17.3555 12.9476C17.2967 12.8301 17.2617 12.7022 17.2523 12.5712C17.243 12.4402 17.2595 12.3086 17.301 12.184C17.3425 12.0594 17.4081 11.9441 17.4942 11.8449C17.5802 11.7456 17.6849 11.6643 17.8024 11.6055C17.9199 11.5467 18.0478 11.5117 18.1788 11.5023C18.3098 11.493 18.4414 11.5095 18.566 11.551C19.6388 11.9085 20.5719 12.5945 21.2331 13.5118C21.8943 14.4291 22.2501 15.5312 22.25 16.662V18.5C22.25 19.2956 21.9339 20.0587 21.3713 20.6213C20.8087 21.1839 20.0456 21.5 19.25 21.5H18.25ZM15.25 3.5C14.9848 3.5 14.7304 3.39464 14.5429 3.20711C14.3554 3.01957 14.25 2.76522 14.25 2.5C14.25 2.23478 14.3554 1.98043 14.5429 1.79289C14.7304 1.60536 14.9848 1.5 15.25 1.5C16.3109 1.5 17.3283 1.92143 18.0784 2.67157C18.8286 3.42172 19.25 4.43913 19.25 5.5V7.5C19.25 8.56087 18.8286 9.57828 18.0784 10.3284C17.3283 11.0786 16.3109 11.5 15.25 11.5C14.9848 11.5 14.7304 11.3946 14.5429 11.2071C14.3554 11.0196 14.25 10.7652 14.25 10.5C14.25 10.2348 14.3554 9.98043 14.5429 9.79289C14.7304 9.60536 14.9848 9.5 15.25 9.5C15.7804 9.5 16.2891 9.28929 16.6642 8.91421C17.0393 8.53914 17.25 8.03043 17.25 7.5V5.5C17.25 4.96957 17.0393 4.46086 16.6642 4.08579C16.2891 3.71071 15.7804 3.5 15.25 3.5Z"
                            fill="#697077"
                          />
                        </g>
                      </svg>
                    </div>
                    <div className="grow shrink basis-0 flex-col justify-start items-start inline-flex">
                      <div className="self-stretch justify-start items-center gap-2 inline-flex">
                        <div className="grow shrink basis-0 text-[#21272a] text-2xl font-bold font-['Roboto'] leading-relaxed">
                          11K+
                        </div>
                      </div>
                      <div className="text-[#697077] text-base font-normal font-['Roboto'] leading-snug">
                        Subscribers
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container max-w-7xl px-5 py-16">
          <div className="text-[#014870] text-[40px] font-bold font-['Roboto'] leading-[48px]">
            Social Network
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
