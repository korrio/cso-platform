import MainLayout from "@/layouts/MainLayout";

export default function Reports() {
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
        <div className="container max-w-7xl px-5">
          <h2 className="text-black text-[40px] font-medium font-['Roboto'] leading-[44px] mb-2">
            Reports Download
          </h2>
          <p className="text-black text-base font-normal font-['Roboto'] leading-[17.60px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bibendum
            amet at molestie mattis. 
          </p>
        </div>
      </div>
      <div className="py-6">
        <div className="container max-w-7xl px-5">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {fileList.map((file, index) => (
              <div className="h-10 px-2 py-3 bg-[#ffc50c]/25 rounded" key={index}>
                <a 
                  className="text-black text-base font-normal font-['Roboto'] leading-none tracking-wide flex"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={file.url}
                >
                  {file.fileType === 'file' ? (<img className="h-4 w-4 mr-3" src="/folder-fill.svg" />) : (<img className="h-4 w-4 mr-3" src="/folder-fill.svg" />)}
                  {file.filename}
                </a>{" "}
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
