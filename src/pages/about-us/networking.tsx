/* eslint-disable @next/next/no-img-element */
import TabAboutUs from "@/components/aboutus/TabAboutUs";
import MainLayout from "@/layouts/MainLayout";

export default function Networking() {
  const workList = [
    {
      image: "/icon-a.svg",
      title: "Clinton Health Access Initiative (CHAI)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-b.svg",
      title: "Malaria Consortium (MC)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-c.svg",
      title: "Population Services International (PSI)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-d.svg",
      title: "Community Health and Inclusion Association (CHIA)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-e.svg",
      title: "Population Education and Development Association (PEDA)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-f.svg",
      title: "Health Poverty Action (HPA)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-g.svg",
      title: "Sun Community Health",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-h.svg",
      title: "University Research Community (URC)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-a.svg",
      title: "Save The Children (SC)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-b.svg",
      title: "Raks Thai Foundation (RTF)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-c.svg",
      title: "World Vision Foundation Thailand (WVFT)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-d.svg",
      title: "Shoklo Malaria Research Unit (SMRU)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-e.svg",
      title: "Center for Health Consultation and Community Development (CHD)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-f.svg",
      title: "Center for Supporting Community Development Initiatives (SCDI)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-g.svg",
      title: "Center for Health Consultation and Community Development (CHD)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "/icon-h.svg",
      title: "Health Action Coordinating Committee (HACC)",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
  ];
  return (
    <MainLayout>
      <div className="py-6 px-5">
      <TabAboutUs />
        <div className="container max-w-7xl pt-8">
          <h2 className="text-black text-[40px] font-medium  leading-[44px] mb-2">
            Partners and Networking
          </h2>
          <p className="text-black text-base font-normal  leading-[17.60px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bibendum
            amet at molestie mattis.
          </p>
        </div>
        <div className="container max-w-7xl py-24">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {workList.map((work, index) => (
              <div className="flex items-center" key={index}>
                <img className="w-[90px] h-[90px]" src={work.image} alt="work"/>
                <div>
                  <div className="text-[#161313] text-xl font-bold  leading-7">
                    {work.title}
                  </div>
                  <div className="text-black text-base font-normal  leading-snug">
                    {work.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
