/* eslint-disable @next/next/no-img-element */
import TabAboutUs from "@/components/aboutus/TabAboutUs";
import MainLayout from "@/layouts/MainLayout";

export default function Governance() {
  return (
    <MainLayout>
      <div className="px-5">
        <TabAboutUs />
      </div>

      {/* Advisors Section */}
      <div className="px-5 mb-20 pt-11">
        <div className="container max-w-7xl">
          <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
            Advisors
          </h2>
        </div>
        <div className="container max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {staffData.advisors.map((staff, index) => (
              <div key={index} className="bg-white">
                <img
                  src={staff.image || "https://placehold.co/400x400?text=Member+Image"}
                  alt={staff.name}
                  className="w-full h-[367px] object-cover rounded-md mb-4"
                />
                <h4 className="text-center text-[#21272a] text-lg font-normal leading-[25.20px]">{staff.name}</h4>
                <p className="text-center text-[#697077] text-lg font-normal leading-[25.20px]">{staff.position}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RSC Representatives Section */}
      <div className="px-5 mb-20">
        <div className="container max-w-7xl">
          <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
            RSC Representatives
          </h2>
        </div>
        <div className="container max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {staffData.rscRepresentatives.map((staff, index) => (
              <div key={index} className="bg-white">
                <img
                  src={staff.image || "https://placehold.co/400x400?text=Member+Image"}
                  alt={staff.name}
                  className="w-full h-[367px] object-cover rounded-md mb-4"
                />
                <h4 className="text-center text-[#21272a] text-lg font-normal leading-[25.20px]">{staff.name}</h4>
                <p className="text-center text-[#697077] text-lg font-normal leading-[25.20px]">{staff.country}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RSC Alternate Representatives Section */}
      <div className="px-5 mb-20">
        <div className="container max-w-7xl">
          <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
            RSC Alternate Representatives
          </h2>
        </div>
        <div className="container max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {staffData.rscAlternateRepresentatives.map((staff, index) => (
              <div key={index} className="bg-white">
                <img
                  src={staff.image || "https://placehold.co/400x400?text=Member+Image"}
                  alt={staff.name}
                  className="w-full h-[367px] object-cover rounded-md mb-4"
                />
                <h4 className="text-center text-[#21272a] text-lg font-normal leading-[25.20px]">{staff.name}</h4>
                <p className="text-center text-[#697077] text-lg font-normal leading-[25.20px]">{staff.country}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Steering Committee Members Section */}
      <div className="px-5 mb-20">
        <div className="container max-w-7xl">
          <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
            Steering Committee Members
          </h2>
        </div>
        <div className="container max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {staffData.steeringCommitteeMembers.map((staff, index) => (
              <div key={index} className="bg-white">
                <img
                  src={staff.image || "https://placehold.co/400x400?text=Member+Image"}
                  alt={staff.name}
                  className="w-full h-[367px] object-cover rounded-md mb-4"
                />
                <h4 className="text-center text-[#21272a] text-lg font-normal leading-[25.20px]">{staff.name}</h4>
                <p className="text-center text-[#697077] text-lg font-normal leading-[25.20px]">{staff.country}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="px-5 mb-20">
        <div className="container max-w-7xl">
          <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
            CSO Secretariat
          </h2>
        </div>
        <div className="container max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {staffData.csoSecretariatStaff.map((staff, index) => (
              <div key={index} className="bg-white">
                <img
                  src={staff.image || "https://placehold.co/400x400?text=Member+Image"}
                  alt={staff.name}
                  className="w-full h-[367px] object-cover rounded-md mb-4"
                />
                <h4 className="text-center text-[#21272a] text-lg font-normal leading-[25.20px]">{staff.name}</h4>
                <p className="text-center text-[#697077] text-lg font-normal leading-[25.20px]">{staff.position}</p>
              </div>
            ))}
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
      image: '/people/LouisDaGama.jpg',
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
      image: '/people/VoraTim.jpg', // Placeholder will be used
    },
    {
      name: "Prof. Maxine Whittaker",
      country: "Australia",
      image: '/people/MaxineWhittaker.jpg', // Placeholder will be used
    },
  ],
  rscAlternateRepresentatives: [
    {
      name: "Mr. Bunmeng Chhun",
      country: "Cambodia",
      image: '/people/BunmengChhun.jpg', // Placeholder will be used
    },
    {
      name: "Ms. Moh Moh Lwin",
      country: "Myanmar",
      image: '/people/MohMohLwin.jpg', // Placeholder will be used
    },
  ],
  steeringCommitteeMembers: [
    {
      name: "Mr. Bunmeng Chhun",
      country: "Cambodia - CHAI, Focal Point",
      image: '/people/BunmengChhun.jpg', // Placeholder will be used
    },
    {
      name: "Mr. Yom Meu",
      country: "Cambodia - MC",
      image: '/people/YomMeu.jpg', // Placeholder will be used
    },
    {
      name: "Ms. Pysal Eart",
      country: "Cambodia - PSI",
      image: '/people/PysalEart.jpg', // Placeholder will be used
    },
    {
      name: "Mr. Viengakhone Souriyo",
      country: "Lao PDR - CHIAS, Focal Point",
      image: '/people/ViengakhoneSouriyo.jpg', // Placeholder will be used
    },
    {
      name: "Mr. Santi Douangpraseuth",
      country: "Lao PDR - PEDA",
      image: '/people/SantiDouangpraseuth.jpg', // Placeholder will be used
    },
    {
      name: "Mr. Thet Lynn",
      country: "Lao PDR - HPA",
      image: null, // Placeholder will be used
    },
    {
      name: "Ms. Moh Moh Lwin",
      country: "Myanmar - SCH, Focal Point",
      image: '/people/MohMohLwin.jpg', // Placeholder will be used
    },
    {
      name: "Ms. Hnin Su Su Khin",
      country: "Myanmar - URC",
      image: null, // Placeholder will be used
    },
    {
      name: "Mr. Sai Nay Min Shein",
      country: "Myanmar - SC",
      image: '/people/SaiNayMinShein.jpg', // Placeholder will be used
    },
    {
      name: "Mr. Wasurat Homsud",
      country: "Thailand - RTF, Focal Point",
      image: '/people/WasuratHomsud.jpg', // Placeholder will be used
    },
    {
      name: "Ms. Amaralak Khamhong",
      country: "Thailand - WVFT",
      image: null, // Placeholder will be used
    },
    {
      name: "Mr. Aung Myint Thu",
      country: "Thailand - SMRU",
      image: null, // Placeholder will be used
    },
    {
      name: "Ms. Nham Thi Tuyet Thanh",
      country: "Vietnam - SCDI, Focal Point",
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
      image: null, // Placeholder will be used
    },
  ],
  csoSecretariatStaff: [
    {
      name: "Shreehari Acharya",
      position: "CSO Secretariat",
      image: '/people/ShreehariAcharya.jpg', // Placeholder will be used
    },
    {
      name: "Paweena Orachon",
      position: "CSO Secretariat",
      image: '/people/PaweenaOrachon.jpg', // Placeholder will be used
    },
    {
      name: "Siripim Piboonwach",
      position: "CSO Secretariat",
      image: '/people/SiripimPiboonwach.jpg', // Placeholder will be used
    },
  ],
};
