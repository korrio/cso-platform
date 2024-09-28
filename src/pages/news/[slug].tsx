import MainLayout from "@/layouts/MainLayout";
import { GetServerSideProps } from "next";
import Image from "next/image";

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
    image: {
      data: Media;
    };
  };
}

interface NewsDetailProps {
  pageData: PageData;
}

const NewsDetail: React.FC<NewsDetailProps> = ({ pageData }) => {
  return (
    <MainLayout>
      <div className="container max-w-7xl px-5">
        <div className="text-black text-4xl font-normal leading-[43.20px]">
          {pageData.attributes.title}
        </div>
        <div className="w-full max-h-[600px] sm:max-h-[400px] lg:max-h-[600px] overflow-hidden pt-10">
          <Image
            src={`https://api.cso-platform.org${pageData.attributes.image.data.attributes.url}`}
            alt="Full Width Image"
            layout="responsive"
            width={1920}
            height={1080}
            className="object-cover h-full w-full"
          />
        </div>
        <div
            className="py-10"
          dangerouslySetInnerHTML={{
            __html: pageData.attributes.ckeditor_content,
          }}
        ></div>
      </div>
    </MainLayout>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const res = await fetch(
    `https://api.cso-platform.org/api/articles?filters[slug]=${context.params?.slug}&populate[image][fields][0]=url`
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

export default NewsDetail;
