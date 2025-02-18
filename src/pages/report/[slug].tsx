import MainLayout from "@/layouts/MainLayout";
import { GetServerSideProps } from "next";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import { Viewer, Worker, SpecialZoomLevel } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";

import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";

import "swiper/css";
import "swiper/css/navigation";

import {
  EmailShareButton,
  FacebookShareButton,
  TwitterShareButton,
  EmailIcon,
  FacebookIcon,
  XIcon,
} from "react-share";
import { useEffect, useState } from "react";
import { formatDate } from "@/utils/formattedDate";
import Link from "next/link";

interface Category {
  id: number;
  attributes: {
    name: string;
    slug: string;
  };
}

interface ReportFile {
  id: number;
  attributes: {
    url: string;
    ext: string;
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
    report_file?: {
      data: ReportFile;
    };
  };
}

interface NewsDetailProps {
  pageData: PageData;
}

interface ArticleAttributes {
  title: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
  ckeditor_content: string;
  image: {
    data: Media; // Image can be null if not available
  };
}

// Interface for each article object
interface Article {
  id: number;
  attributes: ArticleAttributes;
}

const ReportDetail: React.FC<NewsDetailProps> = ({ pageData }) => {
  const defaultLayoutPluginInstance = defaultLayoutPlugin();
  
  const SITE_URL = `https://www.cso-platform.org`;
  const NEWS_FULL_URL = `${SITE_URL}/report/${pageData.attributes.slug}`;
  const categorySlug = pageData.attributes.category.data.attributes.slug;
  const limit = 4;

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [posts, setPosts] = useState<Article[]>([]);

  useEffect(() => {
    const getDetails = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/articles?filters[category][slug][$eq]=${categorySlug}&fields[0]=title&fields[1]=slug&fields[2]=publishedAt&populate[image][fields][1]=url&populate[category][fields]=name,slug&pagination[limit]=${limit}`,
        {
          method: "GET",
        }
      );
      const data = await res.json();
      setPosts(data.data);
      setIsLoading(false);
    };
    getDetails();
  }, [categorySlug, limit]);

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
        <div className="w-full pt-10 pb-10">
          {pageData.attributes.report_file?.data && (
            <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.js">
              <div className="h-[750px] border-gray-100">
                <Viewer
                  fileUrl={`${process.env.NEXT_PUBLIC_API_URL}${pageData.attributes.report_file.data.attributes.url}`}
                  defaultScale={SpecialZoomLevel.PageFit}
                  plugins={[defaultLayoutPluginInstance]}
                />
              </div>
            </Worker>
          )}
        </div>
        <div className="text-black text-[40px] font-medium leading-[44px] pb-11">
          Related {pageData.attributes.category.data.attributes.name}
        </div>
        {isLoading ? (
          <>loading</>
        ) : (
          <div className="pb-8">
            <Swiper
              spaceBetween={32}
              slidesPerView={2}
              breakpoints={{
                640: {
                  slidesPerView: 3,
                },
                1024: {
                  slidesPerView: 4,
                },
              }}
              modules={[Navigation]}
              navigation
              onSlideChange={() => console.log("slide change")}
              onSwiper={(swiper) => console.log(swiper)}
            >
              {posts.map((post, index) => {
                return (
                  <SwiperSlide key={index}>
                    <Link
                      href={`/report/${post.attributes.slug}`}
                      className="flex-col justify-start items-start gap-3 inline-flex w-full"
                      key={post.id}
                    >
                      <div className="self-stretch flex-col justify-start items-start gap-2.5 flex">
                        <div className="w-full overflow-hidden">
                          <Image
                            src={
                              post.attributes.image
                                ? `${process.env.NEXT_PUBLIC_API_URL}${post.attributes.image.data.attributes.url}`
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
                        {post.attributes.title}
                      </div>
                      <div className="self-stretch text-[#818285] text-base font-normal ">
                        4 Minutes .{" "}
                      </div>
                      <div className="self-stretch justify-between items-end inline-flex">
                        <div className="text-[#818285] text-sm font-normal  leading-[21px]">
                          {formatDate(post.attributes.publishedAt)}
                        </div>
                        <button className="text-[#0277b9] text-base font-normal  underline">
                          READ MORE
                        </button>
                      </div>
                    </Link>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  try {
    const slug = context.params?.slug;
    if (!slug) {
      return { notFound: true }; // Redirect to 404
    }
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/articles?filters[slug]=${slug}&populate[image][fields][0]=url&populate[category][fields]=name,slug&populate[report_file][fields]=url,ext`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch article details.");
    }

    const data = await response.json();
    if (!data?.data?.length) {
      return { notFound: true }; // Redirect to 404 if no article found
    }

    return {
      props: {
        pageData: data.data[0],
      },
    };
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return { notFound: true }; // Redirect to 404 on fetch error
  }
};

export default ReportDetail;
