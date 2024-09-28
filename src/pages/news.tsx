import MainLayout from "@/layouts/MainLayout";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";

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
  ckeditor_content: string;
  image: {
    data: Media;
  };
}

// Interface for each article object
interface Article {
  id: number;
  attributes: ArticleAttributes;
}

export default function News() {
  const [posts, setPosts] = useState<Article[]>([]);

  useEffect(() => {
    const getDetails = async () => {
      const res = await fetch(
        `https://api.cso-platform.org/api/articles?fields[0]=title&fields[1]=slug&&fields[2]=publishedAt&populate[image][fields][1]=url&pagination[limit]=12`,
        {
          method: "GET",
        }
      );
      const data = await res.json();
      setPosts(data.data);
      console.log("data", data);
      // const filteredContent = data.filter(function (item: any) {
      //     return item.status === "watched";
      // });
      // setContent(filteredContent)
      //setIsLoading(false)
    };
    getDetails();
  }, []);

  return (
    <MainLayout>
      <div className="py-6 px-5">
        <div className="container max-w-7xl">
          <h2 className="text-black text-[40px] font-medium font-['Roboto'] leading-[44px] mb-2">
            News & Updates
          </h2>
          <p className="text-black text-base font-normal font-['Roboto'] leading-[17.60px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bibendum
            amet at molestie mattis.
          </p>
        </div>
      </div>
      <div className="py-6">
        <div className="container max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {posts.map((post, index) => (
              <div
                className="flex-col justify-start items-start gap-3 inline-flex"
                key={index}
              >
                <div className="self-stretch flex-col justify-start items-start gap-2.5 flex">
                  <Image
                    src={`https://api.cso-platform.org${post.attributes.image.data.attributes.url}`}
                    className="self-stretch h-[164px]"
                    width={302}
                    height={164}
                    alt="Picture of the author"
                    style={{objectFit: "cover"}}
                    
                  />
                </div>
                <div className="self-stretch h-[60px] text-black text-xl font-medium font-['Roboto']">
                  {post.attributes.title}
                </div>
                <div className="self-stretch text-[#818285] text-base font-normal font-['Roboto']">
                  4 Minutes .{" "}
                </div>
                <div className="self-stretch justify-between items-end inline-flex">
                  <div className="text-[#818285] text-sm font-normal font-['Roboto'] leading-[21px]">
                    June 24, 2024 .
                  </div>
                  <Link
                    href={`/article/${post.attributes.slug}`}
                    className="text-[#0277b9] text-base font-normal font-['Roboto'] underline"
                  >
                    READ MORE
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
