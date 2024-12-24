/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import MainLayout from "@/layouts/MainLayout";

export default function Tools() {
  interface FileItem {
    filename: string;
    fileType: string;
    url: string;
  }

  interface Category {
    name: string;
    slug: string;
  }

  const cateogries: Category[] = [
    {
      name: "PSEAH",
      slug: "pseah",
    },
    {
      name: "GEDSI",
      slug: "gedsi",
    },
    {
      name: "CLM",
      slug: "clm",
    },
    {
      name: "Malaria",
      slug: "malaria",
    },
    {
      name: "TB",
      slug: "tb",
    },
    {
      name: "Community Engagement",
      slug: "community-engagement",
    },
    {
      name: "One Health",
      slug: "one-health",
    },
    {
      name: "Others",
      slug: "others",
    },
  ];

  const fileList: FileItem[] = [
    {
      filename: "File name no.001 Template",
      fileType: "file",
      url: "https://www.bigpigit.biz/csfs-police/new-arrival-sept-2024.pdf",
    },
    {
      filename: "File name no.002 Template",
      fileType: "file",
      url: "https://www.bigpigit.biz/csfs-police/new-arrival-sept-2024.pdf",
    },
    {
      filename: "File name no.003 Template",
      fileType: "file",
      url: "https://www.bigpigit.biz/csfs-police/new-arrival-sept-2024.pdf",
    },
    {
      filename: "File name no.004 Template",
      fileType: "file",
      url: "https://www.bigpigit.biz/csfs-police/new-arrival-sept-2024.pdf",
    },
    {
      filename: "File name no.001 Template",
      fileType: "file",
      url: "https://www.bigpigit.biz/csfs-police/new-arrival-sept-2024.pdf",
    },
    {
      filename: "File name no.002 Template",
      fileType: "file",
      url: "https://www.bigpigit.biz/csfs-police/new-arrival-sept-2024.pdf",
    },
    {
      filename: "File name no.003 Template",
      fileType: "file",
      url: "https://www.bigpigit.biz/csfs-police/new-arrival-sept-2024.pdf",
    },
    {
      filename: "File name no.004 Template",
      fileType: "file",
      url: "https://www.bigpigit.biz/csfs-police/new-arrival-sept-2024.pdf",
    },
  ];
  return (
    <MainLayout>
      <div className="py-6 px-5">
        <div className="container max-w-7xl px-5">
          <h2 className="text-black text-[40px] font-medium  leading-[44px] mb-2">
            Tools Download
          </h2>
          <p className="text-black text-base font-normal  leading-[17.60px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bibendum
            amet at molestie mattis.
          </p>
        </div>
      </div>
      <div className="px-5 py-6">
        <div className="container max-w-7xl">
          {cateogries.map((category, index) => (
            <div className="mb-8" key={index}>
              <h2 className="text-black text-xl mb:text-3xl font-light mb-4 px-5">
                {category.name}
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 px-5">
                {fileList.map((file, index) => (
                  <div
                    className="h-10 px-2 py-3 bg-[#ffc50c]/25 rounded"
                    key={index}
                  >
                    <a
                      className="text-black text-base font-normal  leading-none tracking-wide flex"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={file.url}
                    >
                      {file.fileType === "file" ? (
                        <img className="h-4 w-4 mr-3" src="/folder-fill.svg" />
                      ) : (
                        <img className="h-4 w-4 mr-3" src="/folder-fill.svg" />
                      )}
                      {file.filename}
                    </a>{" "}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
