import TabAboutUs from "@/components/aboutus/TabAboutUs";
import MainLayout from "@/layouts/MainLayout";
import { useState } from "react";
interface BoxData {
  title: string;
  description: string;
  color: string;
}

export default function GoalObjective() {
  const boxesData: BoxData[] = [
    {
      title: "Elimination",
      description:
        "To advocate for continued resourcing and technically sound approaches for the achievement and maintenance of malaria-free GMS in the context of health for all.",
      color: "bg-[#60b706]",
    },
    {
      title: "Equity",
      description:
        "To support improved inclusiveness of equitable access to health services by removing barriers identified by communities",
      color: "bg-[#0283cb]",
    },
    {
      title: "Effectiveness",
      description:
        "To share knowledge of the best practices and challenges to advocate for equality, accessibility, and sustain health outcomes for all and support coordination of CSO work.",
      color: "bg-[#e9194b]",
    },
    {
      title: "Engagement",
      description:
        "To strengthen the capacity of community-led and community-based organizations and networks to support deliver quality integrated community-led health services through stronger partnerships among communities, CSOs, and key stakeholders.",
      color: "bg-[#ffc50c]",
    },
  ];

  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setFlippedIndex(index === flippedIndex ? null : index);
  };

  function classNames(...classes: (string | boolean)[]) {
    return classes.filter(Boolean).join(" ");
  }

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
            <div className="container max-w-7xl pb-11">
              <h2 className="text-black text-[40px] font-medium  leading-[44px] mb-2">
                Goal
              </h2>
              <p className="text-black ck-content text-xl font-light leading-[34px] text-justify">
                Support communities to have equitable access to quality health
                services and to live and work in healthy and malaria-free
                environments.
              </p>
            </div>
            <div>
              <div className="py-11">
                <h2 className="text-black text-[40px] font-medium  leading-[44px] mb-2">
                  Objectives
                </h2>
              </div>
            </div>
            <div>
              <div className="">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                  {boxesData.map((box, index) => (
                    <div
                      key={index}
                      className={classNames(
                        "w-full h-60 rounded-lg shadow-lg transform transition-transform cursor-pointer",
                        box.color,
                        flippedIndex === index && "rotate-y-180"
                      )}
                      onClick={() => handleClick(index)}
                    >
                      <div className="relative w-full h-full">
                        <div
                          className={classNames(
                            "absolute w-full h-full flex flex-col justify-center items-center transition-opacity duration-500 px-3 py-6",
                            flippedIndex === index ? "opacity-0" : "opacity-100"
                          )}
                        >
                          <p className="text-white font-bold text-2xl leading-[44px] mb-3">
                            {box.title}
                          </p>
                        </div>
                        <div
                          className={classNames(
                            "absolute w-full h-full flex items-center justify-center transition-opacity duration-500 p-4",
                            flippedIndex === index ? "opacity-100" : "opacity-0"
                          )}
                        >
                          <p className="text-white text-sm font-normal leading-snug">
                            {box.description}
                          </p>
                        </div>
                      </div>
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
