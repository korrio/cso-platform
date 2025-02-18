/* eslint-disable @next/next/no-img-element */
import TabAboutUs from "@/components/aboutus/TabAboutUs";
import MainLayout from "@/layouts/MainLayout";


interface Country {
  name: string;
  organizations: string[];
}

export default function Networking() {
  

  const countries: Country[] = [
    {
      name: "Cambodia",
      organizations: [
        "Clinton Health Access Initiative (CHAI)",
        "Malaria Consortium (MC)",
        "Population Services International (PSI)",
      ],
    },
    {
      name: "Lao PDR",
      organizations: [
        "Community Health and Inclusion Association (CHIA)",
        "Population Education and Development Association (PEDA)",
        "Health Poverty Action (HPA)",
      ],
    },
    {
      name: "Myanmar",
      organizations: [
        "Sun Community Health (SCH)",
        "University Research Community (URC)",
        "Save The Children (SC)",
      ],
    },
    {
      name: "Thailand",
      organizations: [
        "Raks Thai Foundation (RTF)",
        "World Vision Foundation Thailand (WVFT)",
        "Shoklo Malaria Research Unit (SMRU)",
      ],
    },
    {
      name: "Vietnam",
      organizations: [
        "Center for Supporting Community Development Initiatives (SCDI)",
        "Center for Health Consultation and Community Development (CHD)",
        "Health Poverty Action (HPA)",
      ],
    },
  ];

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
            <div>
              <h2 className="text-black text-[40px] font-medium leading-[44px] mb-6">
                Partners and Networking
              </h2>
            </div>
            <div>
              <div>
                {countries.map((country: Country, index: number) => (
                  <div className="mb-6" key={index}>
                    <h2 className="text-black text-[40px] font-medium  leading-[44px] mb-2">
                      {country.name}
                    </h2>
                    <ul className="list-disc ml-4">
                      {country.organizations.map((org, idx) => (
                        <li key={idx} className="text-black ck-content text-xl font-light leading-[34px]">{org}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
