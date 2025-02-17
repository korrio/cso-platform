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

const NewsDetail: React.FC<NewsDetailProps> = ({ pageData }) => {
  const SITE_URL = `https://www.cso-platform.org`;
  const NEWS_FULL_URL = `${SITE_URL}/${pageData.attributes.slug}`;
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
        {pageData?.attributes?.image?.data && (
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
        <div className="text-black text-[40px] font-medium leading-[44px] pb-11">
          Related {pageData.attributes.category.data.attributes.name}
        </div>
        {isLoading ? (
          <>loading</>
        ) : (
          <div className="pb-8">
            <Swiper
              spaceBetween={32}
              slidesPerView={1}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 3,
                },
              }}
              modules={[Navigation]}
              navigation
              onSlideChange={() => console.log("slide change")}
              onSwiper={(swiper) => console.log(swiper)}
            >
              {posts.map((post, index) => {
                const { title, slug, image, publishedAt } = post.attributes;
                return (
                  <SwiperSlide key={index}>
                    <NewsCardDefault
                      title={title}
                      url={slug}
                      imageUrl={image?.data?.attributes?.url || ""}
                      publishedAt={publishedAt}
                      type="news"
                    />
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
      `${process.env.NEXT_PUBLIC_API_URL}/api/articles?filters[slug]=${slug}&populate[image][fields][0]=url&populate[category][fields]=name,slug`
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

export default NewsDetail;
