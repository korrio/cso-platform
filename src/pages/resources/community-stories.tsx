import NewsCardDefault from "@/components/news/NewsCardDefault";
import MainLayout from "@/layouts/MainLayout";
import { useEffect, useState } from "react";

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

export default function CommunityStories() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [posts, setPosts] = useState<Article[]>([]);

  useEffect(() => {
    const getDetails = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/articles?filters[category][slug][$eq]=new-report&filters[category][slug][$eq]=new-tools-and-resources&filters[category][slug][$eq]=news-and-update&fields[0]=title&fields[1]=slug&fields[2]=publishedAt&populate[image][fields][1]=url&populate[category][fields]=name,slug&pagination[limit]=12&sort[0]=publishedAt:desc`,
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
      setIsLoading(false);
    };
    getDetails();
  }, []);

  return (
    <MainLayout>
      <div className="py-6 px-5">
        <div className="container max-w-7xl px-5">
          <h2 className="text-black text-[40px] font-medium  leading-[44px] mb-2">
            Community Stories
          </h2>
          <p className="text-black text-base font-normal  leading-[17.60px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bibendum
            amet at molestie mattis.
          </p>
        </div>
      </div>
      <div className="px-5 py-6">
        <div className="container max-w-7xl">
          {isLoading ? (
            <>loading</>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {posts.map((post, index) => (
                <NewsCardDefault
                  key={index}
                  title={post.attributes.title}
                  url={post.attributes.slug}
                  imageUrl={
                    post.attributes.image.data !== null
                      ? post.attributes.image.data.attributes.url
                      : ""
                  }
                  publishedAt={post.attributes.publishedAt}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
