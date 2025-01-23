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

export default function Reports() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [posts, setPosts] = useState<Article[]>([]);

  const meetings = [
    "13th RSC meeting for RAI2E – 26-27 March 2019 (Phnom Penh, Cambodia)",
    "12th RSC meeting for RAI2E – 14-15 November 2018 (Vientiane, Laos)",
    "11th RSC meeting for RAI – 19-20 March 2018 (Bangkok, Thailand)",
    "10th RSC meeting for RAI – 14 September 2017 (Hanoi, Viet Nam)",
    "9th RSC meeting for RAI – 3 March 2017 (Nay Pyi Taw, Myanmar)",
    "8th RSC meeting for RAI – 11 October 2016 (Siem Reap, Cambodia)",
    "7th RSC meeting for RAI – 11 May 2016 (Bangkok, Thailand)",
    "6th RSC meeting for RAI – 19 Nov 2015 (Hanoi, Viet Nam)",
    "5th RSC meeting for RAI – 9 April 2015 (Vientiane, Lao PDR)",
    "4th RSC meeting for RAI – 30 Sept 2014 (Nay Pyi Taw, Myanmar)",
    "3rd RSC meeting for RAI – 28th Mar 2014 (Phnom Penh, Cambodia)",
    "2nd RSC meeting for RAI – 6th Dec 2013 (Bangkok, Thailand)",
    "1st RSC meeting for RAI – 14th Aug 2013 (Bangkok, Thailand)",
  ];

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
            Reports Download
          </h2>
          <p className="text-black text-base font-normal  leading-[17.60px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bibendum
            amet at molestie mattis.
          </p>
        </div>
      </div>
      <div className="px-5 py-6">
        <div className="container max-w-7xl">
          <div className="grid gird-cols-1 md:grid-cols-4 gap-6">
            <div className="col-span-3">
              {isLoading ? (
                <>loading</>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
            <div className="md:col-span-1">
              <div className="bg-[#dddddd] p-4 rounded-lg">
                <h2 className="text-black text-lg font-medium mb-4">
                  Recently Reported
                </h2>
                <ul className="list-outside list-disc ml-4">
                {meetings.map((report, index) => (
                  <li key={index} className="mb-2 text-[#0277b9]">{report}</li>
                ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
