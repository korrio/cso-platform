/* eslint-disable @next/next/no-img-element */
import TabAboutUs from "@/components/aboutus/TabAboutUs";
import MainLayout from "@/layouts/MainLayout";

export default function Governance() {
  return (
    <MainLayout>
      <div className="container max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 px-4 md:px-16">
          <div className="md:col-span-3 lg:col-span-2">
            <div className="px-3 py-2 bg-[#ffc50c] justify-start items-center mb-4 hidden md:block">
              <div className="grow shrink basis-0 text-white text-sm font-normal leading-none">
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
                  Advisors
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
                  RSC Representatives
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
                  RSC Alternate Representatives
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

            {/* Steering Committee Members Section */}
            <div className="px-5 mb-20">
              <div>
                <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
                  Steering Committee Members
                </h2>
              </div>
              <div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {staffData.steeringCommitteeMembers.map((staff, index) => (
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
      name: "Mr. Louis Da Gama",
      position: "Advisor",
      image: "/people/LouisDaGama.jpg",
    },
    {
      name: "Ms. Linna Khorn",
      position: "Advisor",
      image: null, // Placeholder will be used
    },
  ],
  rscRepresentatives: [
    {
      name: "Mr. Vora Tim",
      country: "Cambodia",
      image: "/people/VoraTim.jpg", // Placeholder will be used
    },
    {
      name: "Prof. Maxine Whittaker",
      country: "Australia",
      image: "/people/MaxineWhittaker.jpg", // Placeholder will be used
    },
  ],
  rscAlternateRepresentatives: [
    {
      name: "Mr. Bunmeng Chhun",
      country: "Cambodia",
      image: "/people/BunmengChhun.jpg", // Placeholder will be used
    },
    {
      name: "Ms. Moh Moh Lwin",
      country: "Myanmar",
      image: "/people/MohMohLwin.jpg", // Placeholder will be used
    },
  ],
  steeringCommitteeMembers: [
    {
      name: "Mr. Bunmeng Chhun",
      country: "Focal Point, Cambodia - CHAI",
      image: "/people/BunmengChhun.jpg", // Placeholder will be used
    },
    {
      name: "Mr. Yom Meu",
      country: "Cambodia - MC",
      image: "/people/YomMeu.jpg", // Placeholder will be used
    },
    {
      name: "Ms. Pysal Eart",
      country: "Cambodia - PSI",
      image: "/people/PysalEart.jpg", // Placeholder will be used
    },
    {
      name: "Ms. Phoutthakone Norphansy",
      country: "Focal Point, Lao PDR - CHIAS",
      image: "/people/PhoutthakoneNorphansy.jpg", // Placeholder will be used
    },
    {
      name: "Mr. Santi Douangpraseuth",
      country: "Lao PDR - PEDA",
      image: "/people/SantiDouangpraseuth.jpg", // Placeholder will be used
    },
    {
      name: "Mr. Thet Lynn",
      country: "Lao PDR - HPA",
      image: null, // Placeholder will be used
    },
    {
      name: "Ms. Moh Moh Lwin",
      country: "Focal Point, Myanmar - SCH",
      image: "/people/MohMohLwin.jpg", // Placeholder will be used
    },
    {
      name: "Ms. Hnin Su Su Khin",
      country: "Myanmar - URC",
      image: "/people/HninSuSuKhin.jpg", // Placeholder will be used
    },
    {
      name: "Mr. Sai Nay Min Shein",
      country: "Myanmar - SC",
      image: "/people/SaiNayMinShein.jpg", // Placeholder will be used
    },
    {
      name: "Mr. Wasurat Homsud",
      country: "Focal Point, Thailand - RTF",
      image: "/people/WasuratHomsud.jpg", // Placeholder will be used
    },
    {
      name: "Ms. Amaralak Khamhong",
      country: "Thailand - WVFT",
      image: "/people/AmaralakKhamhong.jpg", // Placeholder will be used
    },
    {
      name: "Mr. Aung Myint Thu",
      country: "Thailand - SMRU",
      image: "/people/AungMyintThu.jpeg", // Placeholder will be used
    },
    {
      name: "Ms. Nham Thi Tuyet Thanh",
      country: "Focal Point, Vietnam - SCDI",
      image: null, // Placeholder will be used
    },
    {
      name: "Ms. Nguyen Hoang Yen",
      country: "Vietnam - CHD",
      image: null, // Placeholder will be used
    },
    {
      name: "Mr. Vu Huu Than",
      country: "Vietnam - HPA (Observer)",
      image: "/people/ThanVu.jpg", // Placeholder will be used
    },
  ],
  csoSecretariatStaff: [
    {
      name: "Shreehari Acharya",
      position: "CSO Secretariat",
      image: "/people/ShreehariAcharya.jpg", // Placeholder will be used
    },
    {
      name: "Paweena Orachon",
      position: "CSO Secretariat",
      image: "/people/PaweenaOrachon.jpg", // Placeholder will be used
    },
    {
      name: "Siripim Piboonwach",
      position: "CSO Secretariat",
      image: "/people/SiripimPiboonwach.jpg", // Placeholder will be used
    },
  ],
};
