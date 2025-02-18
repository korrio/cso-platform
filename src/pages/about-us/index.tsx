/* eslint-disable react/no-unescaped-entities */
import TabAboutUs from "@/components/aboutus/TabAboutUs";
import MainLayout from "@/layouts/MainLayout";

export default function AboutUs() {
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
            <p className="mb-4 text-black ck-content text-xl font-light leading-[34px] text-justify">
              Initially focused on malaria in the five Mekong countries, the CSO
              Platform expanded its scope in 2022 to cover additional infectious
              diseases and broader regional priorities across ASEAN countries.
              This includes addressing climate and health issues, promoting the
              One Health approach, and advancing Community-Led Monitoring (CLM),
              Gender Equity, Disability, and Social Inclusion (GEDSI), and the
              Prevention of Sexual Exploitation, Abuse, and Harassment (PSEAH).
              The Platform works closely with Civil Society organizations,
              Community networks, National and local health authorities,
              migrants and their networks, organizations of people living with
              disabilities, development partners and other regional and
              international organizations and networks. It plays a crucial role
              in fostering collaboration between CSOs and other key
              stakeholders, enhancing their capacities, and providing technical
              support in program design and advocacy.
            </p>
            <p className="mb-4 text-black ck-content text-xl font-light leading-[34px] text-justify">
              The CSO Platform, formerly known as the Malaria Free Mekong, is a
              network of over 60 communities and Civil Society Organizations
              (CSOs) from the Mekong subregion. Established in 2014 with the
              support of the Global Fund's Regional Artemisinin Initiative
              Grant, the platform spans Cambodia, Lao PDR, Myanmar, Thailand,
              and Vietnam.
            </p>
            <p className="text-black ck-content text-xl font-light leading-[34px] text-justify">
              Currently funded by the Global Fund under the Regional Artemisinin
              Initiative for Elimination (RAI4E) regional component, the CSO
              Platform serves as the community and civil society engagement
              mechanism for the Regional Steering Committee (RSC) of the Global
              Fund RAI4E grant. It is governed by a steering committee and
              guided by expert advisers. The platform is hosted by ALIGHT and is
              based in Thailand.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
