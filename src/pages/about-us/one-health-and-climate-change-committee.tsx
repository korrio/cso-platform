/* eslint-disable @next/next/no-img-element */
import TabAboutUs from "@/components/aboutus/TabAboutUs";
import MainLayout from "@/layouts/MainLayout";

export default function OneHealthandClimateChangeCommittee() {
  return (
    <MainLayout>
      <div className="container max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 px-4 md:px-16">
          <div className="md:col-span-3 lg:col-span-2">
            <div className="px-3 py-2 bg-[#ffc50c] justify-start items-center mb-4 hidden md:block">
              <div className="grow shrink basis-0 text-white text-base font-bold leading-none">
                About CSO Platform
              </div>
            </div>
            <TabAboutUs />
          </div>
          <div className="md:col-span-9 lg:col-span-10">
            {/* Advisors Section */}
            <div className="px-5 mb-20">
              <div>
                <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
                Chair
                </h2>
              </div>
              <div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {staffData.advisors.map((staff, index) => (
                    <div key={index} className="bg-white">
                      <img
                        src={
                          staff.image ||
                          "https://placehold.co/400x400?text=Member+Image"
                        }
                        alt={staff.name}
                        className="w-full h-72 object-cover rounded-md mb-4"
                      />
                      <h4 className="text-center text-[#21272a] text-lg font-normal leading-[25.20px]">
                        {staff.name}
                      </h4>
                      <p className="text-center text-[#697077] text-lg font-normal leading-[25.20px] uppercase">
                        {staff.position}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RSC Representatives Section */}
            <div className="px-5 mb-20">
              <div>
                <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
                Advisors
                </h2>
              </div>
              <div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {staffData.rscRepresentatives.map((staff, index) => (
                    <div key={index} className="bg-white">
                      <img
                        src={
                          staff.image ||
                          "https://placehold.co/400x400?text=Member+Image"
                        }
                        alt={staff.name}
                        className="w-full h-72 object-cover rounded-md mb-4"
                      />
                      <h4 className="text-center text-[#21272a] text-lg font-normal leading-[25.20px]">
                        {staff.name}
                      </h4>
                      <p className="text-center text-[#697077] text-lg font-normal leading-[25.20px] uppercase">
                        {staff.country}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RSC Alternate Representatives Section */}
            <div className="px-5 mb-20">
              <div>
                <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
                Committee members
                </h2>
              </div>
              <div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {staffData.rscAlternateRepresentatives.map((staff, index) => (
                    <div key={index} className="bg-white">
                      <img
                        src={
                          staff.image ||
                          "https://placehold.co/400x400?text=Member+Image"
                        }
                        alt={staff.name}
                        className="w-full h-72 object-cover rounded-md mb-4"
                      />
                      <h4 className="text-center text-[#21272a] text-lg font-normal leading-[25.20px]">
                        {staff.name}
                      </h4>
                      <p className="text-center text-[#697077] text-lg font-normal leading-[25.20px] uppercase">
                        {staff.country}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

const staffData = {
  advisors: [
    {
      name: "Professor Maxine Whittaker",
      position: "CSO Representative to Global Fund RAI4E Regional Steering Committee (RAI RSC)",
      image: "/people/MaxineWhittaker.jpg",
    },
  ],
  rscRepresentatives: [
    {
      name: "Viengakhone Souriyo",
      country: "Lao PDR",
      image: "/people/ViengakhoneSouriyo.jpg", // Placeholder will be used
    },
    {
      name: "Dr. Serge Morand",
      country: "Thailand",
      image: "/people/SergeMorand.jpg", // Placeholder will be used
    },
  ],
  rscAlternateRepresentatives: [
    {
      name: "Dr. Myint Myint Win",
      country: "Myanmar",
      image: "/people/MyintMyintWin.jpg", // Placeholder will be used
    },
    {
      name: "Dr. Pham Duc Phuc",
      country: "Vietnam",
      image: "/people/Phuc.jpg", // Placeholder will be used
    },
    {
      name: "Ms. Souphavanh Boutthavong",
      country: "Lao PDR",
      image: "/people/Souphavanh.jpg", // Placeholder will be used
    },
    {
      name: "Dr. Soy Ty Kheang",
      country: "Cambodia",
      image: null, // Placeholder will be used
    },
  ],
};
