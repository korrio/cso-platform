import MainLayout from "@/layouts/MainLayout";
import { GetServerSideProps } from "next";

import "swiper/css";
import "swiper/css/navigation";
import "ckeditor5/ckeditor5-content.css";

import Image from "next/image";
import TabWorks from "@/components/works/TabWorks";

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
  // const SITE_URL = `https://www.cso-platform.org`;
  // const NEWS_FULL_URL = `${SITE_URL}/${pageData.attributes.slug}`;

  return (
    <MainLayout>
      <div className="container max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 px-4 md:px-16">
          <div className="md:col-span-3 lg:col-span-2">
            <div className="px-3 py-2 bg-[#ffc50c] justify-start items-center mb-4 hidden md:block">
              <div className="grow shrink basis-0 text-white text-sm font-normal leading-none">
                Our Work
              </div>
            </div>
            <TabWorks />
          </div>
          <div className="md:col-span-9 lg:col-span-10">
            <div className="text-black text-[40px] font-medium capitalize leading-[44px] mb-3">
              {pageData.attributes.title}
            </div>
            {pageData.attributes.slug ===
              "malaria-and-other-infectious-disease" && (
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
                __html: pageData.attributes.ckeditor_content.replaceAll(
                  '"/uploads',
                  `"${process.env.NEXT_PUBLIC_API_URL}/uploads`
                ),
              }}
            ></div>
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
