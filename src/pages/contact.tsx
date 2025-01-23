/* eslint-disable @next/next/no-img-element */
import MainLayout from "@/layouts/MainLayout";
import Link from "next/link";

export default function Contact() {
  const staffData = {
    csoSecretariatStaff: [
      {
        name: "Sheehari Acharya",
        position: "Project Manager",
        image: "/people/ShreehariAcharya.jpg", // Placeholder will be used
      },
      {
        name: "Monthiporn Punya",
        position: "Project Coordinator",
        image: "/people/MonthipornPunya.jpg", // Placeholder will be used
      },
      {
        name: "Siripim Piboonwach",
        position:
          "Monitoring, Evaluation, Accountability, and Learning Officer",
        image: "/people/SiripimPiboonwach.jpg", // Placeholder will be used
      },
      {
        name: "Paweena Orachon",
        position: "Finance Coordinator",
        image: "/people/PaweenaOrachon.jpg", // Placeholder will be used
      },
    ],
  };
  return (
    <MainLayout>
      <div className="px-5">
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
                  src={
                    staff.image ||
                    "https://placehold.co/400x400?text=Member+Image"
                  }
                  alt={staff.name}
                  className="w-full h-[367px] object-cover rounded-md mb-4"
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
      <div className="py-6 px-5">
        <div className="container max-w-7xl">
          <h2 className="text-black text-[40px] font-medium  leading-[44px] mb-2">
            Contact
          </h2>
          <p className="mb-4 text-black ck-content text-xl font-light leading-[34px]">
            140 Soi Sukhumvit 4, Khlong Toei Sub-district, Khlong Toei District,
            Bangkok, 10110 (Thailand)
          </p>
          <div>
          <Link href={"tel:+6621280943"} className="mb-4 text-black ck-content text-xl font-light leading-[34px]">
            Tel: (+66) 2-128-0943
          </Link>
          </div>
          <div>
          <Link href={"mailto:info@malariafreemekong.org"} className="mb-4 text-black ck-content text-xl font-light leading-[34px]">
            E-mail: info@malariafreemekong.org
          </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
