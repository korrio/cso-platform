/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  url: string;
  imageUrl: string;
}

const NewsCardDefault: React.FC<Props> = ({ title, url, imageUrl }) => {
  return (
    <div className="flex-col justify-start items-start gap-3 inline-flex w-full">
      <div className="self-stretch flex-col justify-start items-start gap-2.5 flex">
        <div className="w-full h-[164px] overflow-hidden">
          <Image
            src={`${process.env.NEXT_PUBLIC_API_URL}${imageUrl}`}
            layout="responsive"
            width={1920}
            height={1080}
            className="object-cover h-full w-full"
            alt="Picture of the author"
          />
        </div>
      </div>
      <div className="self-stretch h-[60px] text-black text-xl font-medium line-clamp-2">
        {title}
      </div>
      <div className="self-stretch text-[#818285] text-base font-normal ">
        4 Minutes .{" "}
      </div>
      <div className="self-stretch justify-between items-end inline-flex">
        <div className="text-[#818285] text-sm font-normal  leading-[21px]">
          June 24, 2024 .
        </div>
        <Link
          href={`/news/${url}`}
          className="text-[#0277b9] text-base font-normal  underline"
        >
          READ MORE
        </Link>
      </div>
    </div>
  );
};

export default NewsCardDefault;
