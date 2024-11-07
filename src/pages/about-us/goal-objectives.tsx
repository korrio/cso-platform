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
      description: "To advocate for continued resourcing and technically sound approaches for the achievement and maintenance of malaria-free GMS in the context of health for all.",
      color: "bg-green-400",
    },
    {
      title: "Equity",
      description: "To support improved inclusiveness of equitable access to health services by removing barriers identified by communities",
      color: "bg-blue-400",
    },
    {
      title: "Effectiveness",
      description: "To share knowledge of the best practices and challenges to advocate for equality, accessibility, and sustain health outcomes for all and support coordination of CSO work.",
      color: "bg-red-400",
    },
    {
      title: "Engagement",
      description: "To strengthen the capacity of community-led and community-based organizations and networks to support deliver quality integrated community-led health services through stronger partnerships among communities, CSOs, and key stakeholders.",
      color: "bg-yellow-400",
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
      <div className="py-6 px-5">
        <TabAboutUs />
        <div className="container max-w-7xl pt-8">
          <h2 className="text-black text-[40px] font-medium  leading-[44px] mb-2">
            Goal
          </h2>
          <p className="py-10 text-black ck-content text-xl font-light leading-[34px]">
            Support communities to have equitable access to quality health
            services and to live and work in healthy and malaria-free
            environments.
          </p>
        </div>
      </div>
      <div className="py-6 px-5">
        <div className="container max-w-7xl">
          <h2 className="text-black text-[40px] font-medium  leading-[44px] mb-2">
            Objectives
          </h2>
        </div>
      </div>
      <div className="py-6 px-5">
        <div className="container max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {boxesData.map((box, index) => (
              <div
                key={index}
                className={classNames(
                  "w-full h-64 rounded-md shadow-lg transform transition-transform cursor-pointer",
                  box.color,
                  flippedIndex === index && "rotate-y-180"
                )}
                onClick={() => handleClick(index)}
              >
                <div className="relative w-full h-full">
                  <div
                    className={classNames(
                      "absolute w-full h-full flex items-center justify-center transition-opacity duration-500",
                      flippedIndex === index ? "opacity-0" : "opacity-100"
                    )}
                  >
                    <p className="text-white font-bold text-2xl text-center">
                      {box.title}
                    </p>
                  </div>
                  <div
                    className={classNames(
                      "absolute w-full h-full flex items-center justify-center transition-opacity duration-500 p-8",
                      flippedIndex === index ? "opacity-100" : "opacity-0"
                    )}
                  >
                    <p className="text-white text-center">{box.description}</p>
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
