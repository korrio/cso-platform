import TabAboutUs from "@/components/aboutus/TabAboutUs";
import MainLayout from "@/layouts/MainLayout";

export default function AboutUs() {

  return (
    <MainLayout>
      <div className="py-6 px-5">
        <TabAboutUs />
        <div className="container max-w-7xl pt-8">
          <h2 className="text-black text-[40px] font-medium  leading-[44px] mb-2">
            About us
          </h2>
          <p className="py-10 text-black ck-content text-xl font-light leading-[34px]">
            The CSO Platform, previously known as the Malaria Free Mekong, is
            the network of Communities and Civil Society Organizations from the
            Mekong subregion. It was established in 2014 with support from the
            Global Fund Regional Artemisinin Initiative Grant and primarily
            covers Cambodia, Lao PDR, Myanmar, Thailand, and Vietnam. The
            platform focuses on facilitating collaboration and coordination
            between relevant stakeholders, providing technical support to
            communities and CSOs and community advocacy. Currently the platform
            is funded by the Global Fund under the Regional Artemisinin
            Initiative regional component. It also continuously playing a
            community and Civil Society constituency engagement mechanism for
            the Regional Steering Committee of the Global Fund RAI4E grant.
          </p>
          <p className="py-10 text-black ck-content text-xl font-light leading-[34px]">
            While CSO platform primarily focusing on Malaria in the Mekong
            subregion in 2022, its governance decided to expand its scope to
            ASEAN countries and beyond malaria covering One health, Climate
            change, Community Led Monitoring (CLM), Gender Equity, Disability,
            and Social Inclusiveness (GEDSI), Infectious Disease, and Prevention
            of Sexual Exploitation, Abuse, and Harassment (PSEAH).
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
