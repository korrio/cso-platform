import { formatDate } from "@/utils/formattedDate";
import Link from "next/link";

interface Props {
  title: string;
  url: string;
  publishedAt: string;
}

const NewsCardNoImage: React.FC<Props> = ({ title, url, publishedAt }) => {
  return (
    <Link 
      href={`/news/${url}`}
      className="flex-col justify-start items-start gap-3 inline-flex w-full"
    >
      <div className="text-[#21272a] text-[28px] font-medium leading-8">{title}</div>
      <div className="self-stretch text-[#818285] text-base font-normal  leading-normal">
        4 Minutes .{" "}
      </div>
      <div className="self-stretch justify-between items-end inline-flex">
        <div className="text-[#818285] text-sm font-normal  leading-[21px]">
          {formatDate(publishedAt)}{" "}
        </div>
        <div
          className="text-[#0277b9] text-base font-normal  underline leading-normal"
        >
          READ MORE
        </div>
      </div>
    </Link>
  );
};

export default NewsCardNoImage;
