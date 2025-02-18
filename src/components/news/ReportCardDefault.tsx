/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import { formatDate } from "@/utils/formattedDate";
import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  url: string;
  imageUrl: string;
  publishedAt: string
  type: string;
}

const ReportCardDefault: React.FC<Props> = ({ title, url, imageUrl, publishedAt, type }) => {
  return (
    <Link
      href={`/${type}/${url}`}
      className="flex-col justify-start items-start gap-3 inline-flex w-full"
    >
      <div className="self-stretch flex-col justify-start items-start gap-2.5 flex">
        <div className="w-full overflow-hidden">
          <Image
            src={
              imageUrl
                ? `${process.env.NEXT_PUBLIC_API_URL}${imageUrl}`
                : "/600x400.jpg"
            }
            layout="responsive"
            width={600}
            height={800}
            className="object-cover aspect-[3/4] w-full h-auto"
            alt="Picture of the author"
          />
        </div>
      </div>
      <div className="self-stretch h-[60px] text-[#21272a] text-lg font-medium line-clamp-2">
        {title}
      </div>
      <div className="self-stretch text-[#818285] text-base font-normal ">
        4 Minutes .{" "}
      </div>
      <div className="self-stretch justify-between items-end inline-flex">
        <div className="text-[#818285] text-sm font-normal  leading-[21px]">
          {formatDate(publishedAt)}
        </div>
        <button className="text-[#0277b9] text-base font-normal  underline">
          READ MORE
        </button>
      </div>
    </Link>
  );
};

export default ReportCardDefault;
