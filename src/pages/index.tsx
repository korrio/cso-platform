/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import Map from "@/components/Map";
import NewsByCategory from "@/components/news/NewsByCategory";
import MainLayout from "@/layouts/MainLayout";

export default function Home() {
  return (
    <MainLayout>
      <div>
        <div className="">
          <div className="py-16 h-[500px] flex items-center bg-[url('/website-cover.jpg')] bg-cover bg-bottom md:bg-[center_bottom_-6rem]">
            <div className="container max-w-[1042px] px-5 lg:px-0">
              <div className="relative lg:pt-14">
                <div className="text-black text-3xl lg:text-[40px] font-extralight  leading-[48px]">
                  CSO PLATFORM
                </div>
                <div className="text-black text-4xl lg:text-[64px] font-bold  lg:leading-[76.80px]">
                  A platform of communities and civil society organizations
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container max-w-7xl px-5 pt-11">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 xl:gap-4">
            <div>
              <div
                className="flex pb-3 items-center gap-2 border-b mb-2"
                style={{ borderBottomColor: "#ffc50c" }}
              >
                <img className="w-4 h-4" src="/brand-bullet.svg" />
                <div className="text-black text-xl font-thin ">
                  News and Update
                </div>
              </div>
              <div className="flex flex-col gap-8">
                <NewsByCategory category={"news-and-update"} limit={3} />
              </div>
            </div>
            <div className="xl:col-span-2">
              <div
                className="flex pb-3 items-center gap-2 border-b mb-2"
                style={{ borderBottomColor: "#0283cb" }}
              >
                <img className="w-4 h-4" src="/brand-bullet.svg" />
                <div className="text-black text-xl font-thin ">
                  New Tools and Resources
                </div>
              </div>
              <NewsByCategory
                category={"new-tools-and-resources"}
                limit={2}
                type="large-image"
              />
            </div>
            <div>
              <div
                className="flex pb-3 items-center gap-2 border-b mb-2"
                style={{ borderBottomColor: "#60b706" }}
              >
                <img className="w-4 h-4" src="/brand-bullet.svg" />
                <div className="text-black text-xl font-thin ">New Report</div>
              </div>
              <div className="flex flex-col gap-8">
                <NewsByCategory
                  category={"new-report"}
                  limit={4}
                  type="no-image"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="container max-w-7xl px-5 py-16">
          <div className="flex-col justify-start items-start gap-8 inline-flex relative">
            <div className="self-stretch flex-col justify-start items-center gap-2 flex">
              <h2 className="text-center text-[#21272a] text-[42px] font-bold  leading-[46.20px]">
                Bibendum amet at molestie mattis.
              </h2>
            </div>
            <p className="self-stretch text-center text-[#21272a] text-lg font-normal  leading-[25.20px]">
              Rhoncus morbi et augue nec, in id ullamcorper at sit. Condimentum
              sit nunc in eros scelerisque sed. Commodo in viverra nunc,
              ullamcorper ut. Non, amet, aliquet scelerisque nullam sagittis,
              pulvinar. Fermentum scelerisque sit consectetur hac mi. Mollis leo
              eleifend ultricies purus iaculis.
            </p>
            <div className="">
              <Map />
            </div>
          </div>
        </div>
        <div className="container max-w-7xl px-5 py-16">
          <div className="text-[#014870] text-[40px] font-bold  leading-[48px] mb-5">
            Social Network
          </div>
          <script
            src="https://static.elfsight.com/platform/platform.js"
            async
          ></script>
          <div
            className="elfsight-app-f7937236-b983-438c-93ec-d1d543b2a9e3"
            data-elfsight-app-lazy
          ></div>
        </div>
      </div>
    </MainLayout>
  );
}
