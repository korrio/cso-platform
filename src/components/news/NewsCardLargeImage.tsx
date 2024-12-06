/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  url: string;
  imageUrl: string;
}

const NewsCardLargeImage: React.FC<Props> = ({ title, url, imageUrl }) => {
  return (
    <Link 
      href={`/news/${url}`}
      className="pb-10 border-b border-[#ededed] flex-col justify-start items-start gap-3 inline-flex"
    >
      <div className="w-full xl:h-[341px] overflow-hidden">
        <Image
          src={`${process.env.NEXT_PUBLIC_API_URL}${imageUrl}`}
          layout="responsive"
          width={1920}
          height={1080}
          className="object-cover h-full w-full"
          alt="Picture of the author"
        />
      </div>
      <div className="self-stretch text-[#013755] text-[32px] font-medium  leading-[38.40px]">
        {title}
      </div>
    </Link>
  );
};

export default NewsCardLargeImage;
