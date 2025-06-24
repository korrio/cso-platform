/* eslint-disable @next/next/no-img-element */
import TabAboutUs from "@/components/aboutus/TabAboutUs";
import MainLayout from "@/layouts/MainLayout";

export default function OneHealthandClimateChangeCommittee() {
  return (
    <MainLayout>
      <div className="container max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 px-4 md:px-16">
          <div className="md:col-span-3 lg:col-span-2">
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
      bio: "A public health physician, systems researcher, and applied medical anthropologist, she advances equitable, inclusive, and accessible health services, with leadership in One Health. Since 2021, she has represented Civil Society on the Global Fund's RAI Regional Steering Committee. She serves on the Quadripartite One Health High-Level Expert Panel, Australia's Partnerships for a Healthy Region, and the Lancet Commission on People-Centred Care for UHC. She is also a member of the Asia Pacific Observatory's Independent Review Group and serves as the GEDSI adviser to the Pacific Mosquito Surveillance Strengthening for Impact initiative (2024–2027)."
    },
  ],
  rscRepresentatives: [
    {
      name: "Viengakhone Souriyo",
      country: "Lao PDR",
      image: "/people/ViengakhoneSouriyo.jpg", // Placeholder will be used
      bio: "With over 20 years of experience, Viengakhone Souriyo is a leading advocate for community-led health systems in Laos. As the Executive Director of CHIAs Laos, he has successfully spearheaded national initiatives aimed at promoting inclusive health, advancing rights, and ensuring gender equity. His work strengthens the role of communities and the Lao Civil Society in policy-making and partnership development. Viengakhone actively represents the Laotian community in numerous regional and global coordination bodies focused on HIV, TB, and malaria. His contributions are vital to shaping policies and programs that support marginalized populations, making a significant impact on public health in the region."

    },
    {
      name: "Dr. Serge Morand",
      country: "Thailand",
      image: "/people/SergeMorand.jpg", // Placeholder will be used
      bio: "Dr. Morand is a globally recognized disease ecologist with more than 500 peer-reviewed publications and decades of experience researching the links between biodiversity, health, and emerging infectious diseases. He is a member of the One Health High Level Expert Panel (OHHLEP) and leads the HealthDEEP lab, collaborating across Southeast Asia to address zoonotic risks, antimicrobial resistance, and climate-related health threats. His field-based work and leadership in interdisciplinary research have shaped international One Health strategies and policies."
    },
  ],
  rscAlternateRepresentatives: [
    {
      name: "Dr. Myint Myint Win",
      country: "Myanmar",
      image: "/people/MyintMyintWin.jpg", // Placeholder will be used
      bio: "With over two decades of experience, Dr. Win is a medical doctor and health social scientist who has involved in gender-sensitive health programs across Myanmar. She has led projects integrating SRHR, MHPSS, and climate resilience for vulnerable communities and is known for mentoring emerging women leaders across Southeast Asia. She has secured millions in project funding for INGOs, NGOs and CSOs, and contributes actively to national health-related policies, GBV coordination mechanisms, and SRHR technical working groups."
    },
    {
      name: "Dr. Pham Duc Phuc",
      country: "Vietnam",
      image: "/people/Phuc.jpg", // Placeholder will be used
      bio: "A Vietnamese One Health leader for over two decades, Dr. Phuc integrates human, animal, and environmental health through research and policy. He leads major One Health networks (e.g., BRM, MOHIP, VOHUN) and coordinates high-impact projects on zoonoses, antibiotic resistance, and sustainable agriculture. Dr. Phuc is also a widely published author and key contributor to One Health training in Vietnam and internationally."
    },
    {
      name: "Ms. Souphavanh Boutthavong",
      country: "Lao PDR",
      image: "/people/Souphavanh.jpg", // Placeholder will be used
      bio: "Ms. Boutthavong is a rising community development leader with experience in in disability empowerment and inclusive programming in Laos. Since joining ARMI, she has progressed from volunteer to Deputy Director, overseeing program implementation, stakeholder coordination, and training. She has participated in numerous capacity-building programs and regional initiatives and is passionate about youth mobilization and equitable development, particularly in rural and marginalized communities."
    },
    {
      name: "Dr. Soy Ty Kheang",
      country: "Cambodia",
      image: null, // Placeholder will be used
      bio: "A senior public health expert with over 20 years of experience leading infectious disease control efforts in the Greater Mekong Subregion. In Cambodia, he has advanced malaria elimination, TB surveillance, and HIV programs, including the national TB prevalence survey. His recent work focuses on high-threat pathogen (HTP) preparedness, antimicrobial resistance (AMR), and the One Health approach, collaborating with key ministries to strengthen detection, response, and bio surveillance systems. He also supports the development of diagnostic tools, clinical protocols, and infection prevention measures. "
    },
  ],
};
