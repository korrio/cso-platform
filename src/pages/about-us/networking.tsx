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
      <div className="container max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 px-4 md:px-16">
          <div className="md:col-span-3 lg:col-span-2">
            <div className="px-3 py-2 bg-[#ffc50c] justify-start items-center mb-4 hidden md:block">
              <div className="grow shrink basis-0 text-white text-sm font-normal leading-none">
                About us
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
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {workList.map((work, index) => (
                  <div className="flex flex-col items-center" key={index}>
                    <img
                      className="w-[90px] h-[90px]"
                      src={work.image}
                      alt="work"
                    />
                    <div>
                      <div className="text-center text-black text-xl font-normal leading-snug">
                        {work.title}
                      </div>
                      <div className="text-center text-[#a7a7a7] text-xl font-normal leading-snug">
                        {work.description}
                      </div>
                    </div>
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
