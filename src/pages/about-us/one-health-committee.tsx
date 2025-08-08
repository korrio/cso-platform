/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import TabAboutUs from "@/components/aboutus/TabAboutUs";
import MainLayout from "@/layouts/MainLayout";

// Union type for all possible staff member types
type StaffMember = Advisor | Representative;

export default function OneHealthCommittee() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedMember, setSelectedMember] = useState<StaffMember | null>(null);

  const openModal = (member: StaffMember): void => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  const closeModal = (): void => {
    setIsModalOpen(false);
    setSelectedMember(null);
  };

  interface MemberCardProps {
    staff: StaffMember;
    showPosition?: boolean;
  }

  const MemberCard = ({ staff, showPosition = false }: MemberCardProps) => (
    <div 
      key={staff.name} 
      className="bg-white cursor-pointer"
      onClick={() => openModal(staff)}
    >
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
        {showPosition && 'position' in staff ? staff.position : 'country' in staff ? staff.country : ''}
      </p>
    </div>
  );

  return (
    <MainLayout>
      <div className="container max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 px-4 md:px-16">
          <div className="md:col-span-3 lg:col-span-2">
            <TabAboutUs />
          </div>
          <div className="md:col-span-9 lg:col-span-10">
            {/* Chair Section */}
            <div className="px-5 mb-20">
              <div>
                <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
                  Chair
                </h2>
              </div>
              <div>
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
                  {staffData.advisors.map((staff, index) => (
                    <MemberCard key={index} staff={staff} showPosition={true} />
                  ))}
                </div>
              </div>
            </div>

            {/* Advisors Section */}
            <div className="px-5 mb-20">
              <div>
                <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
                  Advisors
                </h2>
              </div>
              <div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {staffData.rscRepresentatives.map((staff, index) => (
                    <MemberCard key={index} staff={staff} showPosition={false} />
                  ))}
                </div>
              </div>
            </div>

            {/* Committee Members Section */}
            <div className="px-5 mb-20">
              <div>
                <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
                  Committee members
                </h2>
              </div>
              <div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {staffData.rscAlternateRepresentatives.map((staff, index) => (
                    <MemberCard key={index} staff={staff} showPosition={false} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bio Modal */}
      <Transition appear show={isModalOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <Dialog.Title
                      as="h3"
                      className="text-2xl font-semibold leading-6 text-gray-900"
                    >
                      {selectedMember?.name}
                    </Dialog.Title>
                    <button
                      type="button"
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                      onClick={closeModal}
                    >
                      <span className="sr-only">Close</span>
                      <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </div>

                  {selectedMember && (
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-1">
                        <h4 className="text-lg font-medium text-gray-900 mb-3">
                          Biography
                        </h4>
                        <p className="text-gray-700 leading-relaxed">
                          {selectedMember.bio}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-blue-100 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition-colors"
                      onClick={closeModal}
                    >
                      Close
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </MainLayout>
  );
}

// TypeScript interfaces
interface BaseStaffMember {
  name: string;
  image: string | null;
  bio: string;
}

interface Advisor extends BaseStaffMember {
  position: string;
}

interface Representative extends BaseStaffMember {
  country: string;
}

interface StaffData {
  advisors: Advisor[];
  rscRepresentatives: Representative[];
  rscAlternateRepresentatives: Representative[];
}

const staffData: StaffData = {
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
      image: "/people/ViengakhoneSouriyo.jpg",
      bio: "With over 20 years of experience, Viengakhone Souriyo is a leading advocate for community-led health systems in Laos. As the Executive Director of CHIAs Laos, he has successfully spearheaded national initiatives aimed at promoting inclusive health, advancing rights, and ensuring gender equity. His work strengthens the role of communities and the Lao Civil Society in policy-making and partnership development. Viengakhone actively represents the Laotian community in numerous regional and global coordination bodies focused on HIV, TB, and malaria. His contributions are vital to shaping policies and programs that support marginalized populations, making a significant impact on public health in the region."

    },
    {
      name: "Dr. Serge Morand",
      country: "Thailand",
      image: "/people/SergeMorand.jpg",
      bio: "Dr. Morand is a globally recognized disease ecologist with more than 500 peer-reviewed publications and decades of experience researching the links between biodiversity, health, and emerging infectious diseases. He is a member of the One Health High Level Expert Panel (OHHLEP) and leads the HealthDEEP lab, collaborating across Southeast Asia to address zoonotic risks, antimicrobial resistance, and climate-related health threats. His field-based work and leadership in interdisciplinary research have shaped international One Health strategies and policies."
    },
  ],
  rscAlternateRepresentatives: [
    {
      name: "Dr. Myint Myint Win",
      country: "Myanmar",
      image: "/people/MyintMyintWin.jpg",
      bio: "With over two decades of experience, Dr. Win is a medical doctor and health social scientist who has involved in gender-sensitive health programs across Myanmar. She has led projects integrating SRHR, MHPSS, and climate resilience for vulnerable communities and is known for mentoring emerging women leaders across Southeast Asia. She has secured millions in project funding for INGOs, NGOs and CSOs, and contributes actively to national health-related policies, GBV coordination mechanisms, and SRHR technical working groups."
    },
    {
      name: "Dr. Pham Duc Phuc",
      country: "Vietnam",
      image: "/people/Phuc.jpg",
      bio: "A Vietnamese One Health leader for over two decades, Dr. Phuc integrates human, animal, and environmental health through research and policy. He leads major One Health networks (e.g., BRM, MOHIP, VOHUN) and coordinates high-impact projects on zoonoses, antibiotic resistance, and sustainable agriculture. Dr. Phuc is also a widely published author and key contributor to One Health training in Vietnam and internationally."
    },
    {
      name: "Ms. Souphavanh Boutthavong",
      country: "Lao PDR",
      image: "/people/Souphavanh.jpg",
      bio: "Ms. Boutthavong is a rising community development leader with experience in in disability empowerment and inclusive programming in Laos. Since joining ARMI, she has progressed from volunteer to Deputy Director, overseeing program implementation, stakeholder coordination, and training. She has participated in numerous capacity-building programs and regional initiatives and is passionate about youth mobilization and equitable development, particularly in rural and marginalized communities."
    },
    {
      name: "Dr. Soy Ty Kheang",
      country: "Cambodia",
      image: "/people/SoyTy.jpg",
      bio: "A senior public health expert with over 20 years of experience leading infectious disease control efforts in the Greater Mekong Subregion. In Cambodia, he has advanced malaria elimination, TB surveillance, and HIV programs, including the national TB prevalence survey. His recent work focuses on high-threat pathogen (HTP) preparedness, antimicrobial resistance (AMR), and the One Health approach, collaborating with key ministries to strengthen detection, response, and bio surveillance systems. He also supports the development of diagnostic tools, clinical protocols, and infection prevention measures."
    },
    {
      name: "Shreehari Acharya",
      country: "CSO Secretariat",
      image: "/people/ShreehariAcharya.jpg",
      bio: "CSO Secretariat member supporting the One Health Committee initiatives and coordination activities."
    }
  ],
};