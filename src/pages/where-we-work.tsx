/* eslint-disable @next/next/no-img-element */
import MainLayout from "@/layouts/MainLayout";

export default function WhereWeWork() {
  const workList = [
    {
      image: "icon-a.svg",
      title: "Lorem Ipsum",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "icon-b.svg",
      title: "Lorem Ipsum",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "icon-c.svg",
      title: "Lorem Ipsum",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "icon-d.svg",
      title: "Lorem Ipsum",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "icon-e.svg",
      title: "Lorem Ipsum",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "icon-f.svg",
      title: "Lorem Ipsum",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "icon-g.svg",
      title: "Lorem Ipsum",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
    {
      image: "icon-h.svg",
      title: "Lorem Ipsum",
      description: "Vel odio leo lacus, maecenas elit sagittis aliquam amet.",
    },
  ];
  return (
    <MainLayout>
      <div className="py-6 px-5">
        <div className="container max-w-7xl">
          <h2 className="text-black text-[40px] font-medium font-['Roboto'] leading-[44px] mb-2">
            Where we work
          </h2>
          <p className="text-black text-base font-normal font-['Roboto'] leading-[17.60px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bibendum
            amet at molestie mattis.
          </p>
        </div>
        <div className="container max-w-7xl">
          <img src="wherewework.svg" alt=""/>
        </div>
        <div className="container max-w-7xl py-24">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {workList.map((work, index) => (
              <div className="flex items-center" key={index}>
                <img className="w-[90px] h-[90px]" src={work.image} alt="work"/>
                <div>
                  <div className="text-[#161313] text-xl font-bold font-['Roboto'] leading-7">
                    {work.title}
                  </div>
                  <div className="text-black text-base font-normal font-['Roboto'] leading-snug">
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
