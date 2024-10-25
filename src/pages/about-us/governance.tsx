/* eslint-disable @next/next/no-img-element */
import TabAboutUs from "@/components/aboutus/TabAboutUs";
import MainLayout from "@/layouts/MainLayout";

export default function Governance() {
  return (
    <MainLayout>
      <div className="py-6 px-5">
        <TabAboutUs />
        <div className="container max-w-7xl pt-8">
          <h2 className="text-black text-[40px] font-medium leading-[44px] mb-2">
            Governance
          </h2>
        </div>
      </div>

      {/* Advisors Section */}
      <div className="py-6 px-5">
        <div className="container max-w-7xl">
          <h2 className="text-black text-lg font-medium leading-[44px] mb-2">
            Advisors
          </h2>
        </div>
        <div className="container max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {staffData.advisors.map((staff, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-2 md:p-4">
                <img
                  src={staff.image || "https://placehold.co/400x400?text=Member+Image"}
                  alt={staff.name}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h4 className="text-base md:text-xl font-semibold mb-2">{staff.name}</h4>
                <p className="text-gray-600">{staff.position}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RSC Representatives Section */}
      <div className="py-6 px-5">
        <div className="container max-w-7xl">
          <h2 className="text-black text-lg font-medium leading-[44px] mb-2">
            RSC Representatives
          </h2>
        </div>
        <div className="container max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {staffData.rscRepresentatives.map((staff, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-2 md:p-4">
                <img
                  src={staff.image || "https://placehold.co/400x400?text=Member+Image"}
                  alt={staff.name}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h4 className="text-base md:text-xl font-semibold mb-2">{staff.name}</h4>
                <p className="text-gray-600">{staff.country}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RSC Alternate Representatives Section */}
      <div className="py-6 px-5">
        <div className="container max-w-7xl">
          <h2 className="text-black text-lg font-medium leading-[44px] mb-2">
            RSC Alternate Representatives
          </h2>
        </div>
        <div className="container max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {staffData.rscAlternateRepresentatives.map((staff, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-2 md:p-4">
                <img
                  src={staff.image || "https://placehold.co/400x400?text=Member+Image"}
                  alt={staff.name}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h4 className="text-base md:text-xl font-semibold mb-2">{staff.name}</h4>
                <p className="text-gray-600">{staff.country}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Steering Committee Members Section */}
      <div className="py-6 px-5">
        <div className="container max-w-7xl">
          <h2 className="text-black text-lg font-medium leading-[44px] mb-2">
            Steering Committee Members
          </h2>
        </div>
        <div className="container max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {staffData.steeringCommitteeMembers.map((staff, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-2 md:p-4">
                <img
                  src={staff.image || "https://placehold.co/400x400?text=Member+Image"}
                  alt={staff.name}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h4 className="text-base md:text-xl font-semibold mb-2">{staff.name}</h4>
                <p className="text-gray-600">{staff.country}</p>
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
      image: null, // Placeholder will be used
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
      image: null, // Placeholder will be used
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
};
