import NewsCardDefault from "@/components/news/NewsCardDefault";
import MainLayout from "@/layouts/MainLayout";
import { GetServerSideProps } from "next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  EmailShareButton,
  FacebookShareButton,
  TwitterShareButton,
  EmailIcon,
  FacebookIcon,
  XIcon,
} from "react-share";

interface Category {
  id: number;
  attributes: {
    name: string;
    slug: string;
  };
}

interface Media {
  id: number;
  attributes: {
    url: string;
  };
}

interface PageData {
  attributes: {
    title: string;
    ckeditor_content: string;
    slug: string;
    image: {
      data: Media;
    };
    category: {
      data: Category;
    };
  };
}

interface NewsDetailProps {
  pageData: PageData;
}

const WorkDetail: React.FC<NewsDetailProps> = ({ pageData }) => {
  const SITE_URL = `https://www.cso-platform.org`;
  const NEWS_FULL_URL = `${SITE_URL}/${pageData.attributes.slug}`;

  return (
    <MainLayout>
      <div className="container max-w-7xl px-5">
        <div className="text-black text-4xl font-normal leading-[43.20px] mb-4">
          {pageData.attributes.title}
        </div>
        <div className="h-6 justify-start items-center gap-4 inline-flex">
          <div className="text-[#818285] text-base font-normal leading-tight flex items-center">
            Share on :
            <div className="flex">
              <EmailShareButton url={NEWS_FULL_URL}>
                <EmailIcon
                  size={32}
                  round={true}
                  bgStyle={{ fill: "transparent" }}
                  iconFillColor="#000000"
                />
              </EmailShareButton>
              <FacebookShareButton url={NEWS_FULL_URL}>
                <FacebookIcon
                  size={32}
                  round={true}
                  bgStyle={{ fill: "transparent" }}
                  iconFillColor="#000000"
                />
              </FacebookShareButton>
              <TwitterShareButton url={NEWS_FULL_URL}>
                <XIcon
                  size={32}
                  round={true}
                  bgStyle={{ fill: "transparent" }}
                  iconFillColor="#000000"
                />
              </TwitterShareButton>
            </div>
          </div>
          <div className="justify-start items-center gap-2 flex">
            <div className="w-6 h-6 relative" />
            <div className="w-[15.65px] h-4 relative">
              <div className="w-[15.65px] h-4 left-0 top-0 absolute"></div>
            </div>
            <div className="w-6 h-6 relative" />
          </div>
        </div>
        {pageData.attributes.image.data !== null && (
          <div className="w-full max-h-[600px] sm:max-h-[400px] lg:max-h-[600px] overflow-hidden pt-10">
            <Image
              src={`${process.env.NEXT_PUBLIC_API_URL}${pageData.attributes.image.data.attributes.url}`}
              alt="Full Width Image"
              layout="responsive"
              width={1920}
              height={1080}
              className="object-cover h-full w-full"
            />
          </div>
        )}
        <div
          className="py-10 text-black ck-content text-xl font-light leading-[34px]"
          dangerouslySetInnerHTML={{
            __html: pageData.attributes.ckeditor_content.replaceAll(
              '"/uploads',
              `"${process.env.NEXT_PUBLIC_API_URL}/uploads`
            ),
          }}
        ></div>
      </div>
    </MainLayout>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/articles?filters[slug]=${context.params?.slug}&populate[image][fields][0]=url&populate[category][fields]=name,slug`
  );
  const json = await res.json();

  /*   if (!json.data.length) {
      return handleRedirection(
        context.params.slug,
        context.preview,
        "restaurants"
      );
    } */

  return {
    props: {
      pageData: json.data[0],
    },
  };
};

export default WorkDetail;
