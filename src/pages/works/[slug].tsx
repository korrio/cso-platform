import MainLayout from "@/layouts/MainLayout";
import { GetServerSideProps } from "next";

import "swiper/css";
import "swiper/css/navigation";
import "ckeditor5/ckeditor5-content.css";

import Image from "next/image";
import TabWorks from "@/components/works/TabWorks";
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

interface Media {
  id: number;
  attributes: {
    url: string;
  };
}

interface ArticleAttributes {
  title: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
  ckeditor_content?: string;
  tool_category?: {
    data: {
      id: number;
      attributes: {
        name: string;
        slug: string;
      };
    };
  };
  image: {
    data: Media; // Image can be null if not available
  };
}

// Interface for each article object
interface Article {
  id: number;
  attributes: ArticleAttributes;
}

const WorkDetail: React.FC<NewsDetailProps> = ({ pageData }) => {
  // const SITE_URL = `https://www.cso-platform.org`;
  // const NEWS_FULL_URL = `${SITE_URL}/${pageData.attributes.slug}`;
  const limit = 3;

  const [, setIsLoading] = useState<boolean>(true);
  const [posts, setPosts] = useState<Article[]>([]);

  const categorySlug = pageData.attributes.slug;

  useEffect(() => {
    const getDetails = async () => {
      // First try to fetch tools for this category
      let res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tools?filters[tool_category][slug][$eq]=${categorySlug}&fields[0]=title&fields[1]=slug&fields[2]=publishedAt&populate[image][fields][1]=url&populate[tool_category][fields]=name,slug&pagination[limit]=${limit}`,
        {
          method: "GET",
        }
      );
      let data = await res.json();
      
      // If no tools found, try to fetch recent articles/reports
      if (!data.data || data.data.length === 0) {
        res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/articles?fields[0]=title&fields[1]=slug&fields[2]=publishedAt&populate[image][fields][1]=url&populate[category][fields]=name,slug&pagination[limit]=${limit}&sort=publishedAt:desc`,
          {
            method: "GET",
          }
        );
        data = await res.json();
      }
      
      setPosts(data.data);
      setIsLoading(false);
    };
    getDetails();
  }, [categorySlug, limit]);

  return (
    <MainLayout>
      <div className="container max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 px-4 xl:px-0">
          <div className="col-span-12 md:col-span-3 lg:col-span-3 xl:col-span-2">
            <div className="px-3 py-2 bg-[#ffc50c] justify-start items-center mb-4 hidden md:block">
              <div className="grow shrink basis-0 text-white text-base font-bold leading-none">
                Our Work
              </div>
            </div>
            <TabWorks />
          </div>
          <div className="col-span-12 md:col-span-9 lg:col-span-7 xl:col-span-8">
            <div className="text-black text-[40px] font-medium leading-[44px] mb-3">
              {pageData.attributes.title}
            </div>
            {pageData.attributes.slug ===
              "malaria-and-other-infectious-diseases" && (
              <div className="text-black text-base font-normal leading-[17.60px]">
                Supporting Malaria Free Community
              </div>
            )}
            {pageData.attributes.image.data !== null && (
              <div className="w-full max-h-[600px] sm:max-h-[400px] lg:max-h-[600px] overflow-hidden pt-8">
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
              className="py-8 text-black ck-content text-xl font-light leading-[34px]"
              dangerouslySetInnerHTML={{
                __html: pageData.attributes.ckeditor_content
                  .replaceAll(
                    '"/uploads',
                    `"${process.env.NEXT_PUBLIC_API_URL}/uploads`
                  )
                  .replaceAll(
                    '/about-us/governance',
                    '/about-us/cso-steering-committee'
                  ),
              }}
            ></div>
          </div>
          <div className="col-span-12 lg:col-span-2 xl:col-span-2">
            <h4 className="font-bold mb-6">Related Resources</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              {posts.map((post, index) => {
                // Determine the correct link based on whether it's a tool or article
                const linkHref = post.attributes.tool_category 
                  ? `/tools/${post.attributes.slug}` 
                  : `/news/${post.attributes.slug}`;
                
                return (
                  <Link
                    href={linkHref}
                    className="flex-col justify-start items-start gap-2 inline-flex w-full"
                    key={index}
                  >
                    <div className="self-stretch flex-col justify-start items-start gap-2.5 flex">
                      <div className="w-full overflow-hidden">
                        <Image
                          //src="/600x400.jpg"
                          src={
                            post.attributes.image && post.attributes.image.data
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
                    <div className="self-stretch text-[#21272a] text-base font-medium line-clamp-2">
                      {post.attributes.title}
                    </div>
                    <div className="self-stretch text-[#818285] text-xs font-normal ">
                    </div>
                    <div className="self-stretch justify-between items-end inline-flex">
                      <div className="text-[#818285] text-xs font-normal">
                        {formatDate(post.attributes.publishedAt)}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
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
