import MainLayout from "@/layouts/MainLayout";

export default function News() {
  interface FileItem {
    filename: string;
    fileType: string;
    url: string;
  }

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
        <div className="container max-w-7xl">
          <h2 className="text-black text-[40px] font-medium font-['Roboto'] leading-[44px] mb-2">
            News & Updates
          </h2>
          <p className="text-black text-base font-normal font-['Roboto'] leading-[17.60px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bibendum
            amet at molestie mattis.
          </p>
        </div>
      </div>
      <div className="py-6">
        <div className="container max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fileList.map((file, index) => (
              <div
                className="flex-col justify-start items-start gap-3 inline-flex"
                key={index}
              >
                <div className="self-stretch flex-col justify-start items-start gap-2.5 flex">
                  <img
                    className="self-stretch h-[164px]"
                    src="https://via.placeholder.com/295x164"
                  />
                </div>
                <div className="self-stretch h-[60px] text-black text-xl font-medium font-['Roboto']">
                  Contrary to popular belief, Lorem Ipsum is not simply random
                  text
                </div>
                <div className="self-stretch text-[#818285] text-base font-normal font-['Roboto']">
                  4 Minutes .{" "}
                </div>
                <div className="self-stretch justify-between items-end inline-flex">
                  <div className="text-[#818285] text-sm font-normal font-['Roboto'] leading-[21px]">
                    June 24, 2024 .
                  </div>
                  <div className="text-[#0277b9] text-base font-normal font-['Roboto'] underline">
                    READ MORE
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
