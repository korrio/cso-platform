import { useEffect, useState } from "react";
import Spinner from "../Spinner";
import NewsCardDefault from "./NewsCardDefault";
import NewsCardNoImage from "./NewsCardNoImage";
import NewsCardLargeImage from "./NewsCardLargeImage";
import ReportCardDefault from "./ReportCardDefault";

interface Props {
  category: string;
  limit: number;
  type?: string;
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

const NewsByCategory: React.FC<Props> = ({
  category,
  limit,
  type = "default",
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [posts, setPosts] = useState<Article[]>([]);

  useEffect(() => {
    const getDetails = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/articles?filters[category][slug][$eq]=${category}&fields[0]=title&fields[1]=slug&fields[2]=publishedAt&populate[image][fields][1]=url&populate[category][fields]=name,slug&pagination[limit]=${limit}&sort=publishedAt:desc`,
        {
          method: "GET",
        }
      );
      const data = await res.json();
      setPosts(data.data);
      setIsLoading(false);
    };
    getDetails();
  }, [category, limit]);

  return (
    <>
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          {posts.map((post, index) => {
            const { title, slug, image } = post.attributes;

            // Render different components based on the `type` prop or image availability
            if (type === "large-image" && image && image.data) {
              // Render large image card
              return (
                <NewsCardLargeImage
                  key={index}
                  title={title}
                  url={slug}
                  imageUrl={image.data.attributes.url}
                />
              );
            } else if (type === "no-image" || !image || !image.data) {
              // Render no image card
              return (
                <NewsCardNoImage
                  key={index}
                  title={title}
                  url={slug}
                  publishedAt={post.attributes.publishedAt}
                />
              );
            } else if (type === "report") {
              return (
                <ReportCardDefault
                  key={index}
                  title={title}
                  url={slug}
                  imageUrl={
                    post.attributes.image.data !== null
                      ? post.attributes.image.data.attributes.url
                      : ""
                  }
                  type="report"
                  publishedAt={post.attributes.publishedAt}
                />
              );
            } else {
              // Render default image card
              return (
                <NewsCardDefault
                  key={index}
                  title={title}
                  url={slug}
                  imageUrl={image.data.attributes.url}
                  publishedAt={post.attributes.publishedAt}
                  type="news"
                />
              );
            }
          })}
        </>
      )}
    </>
  );
};

export default NewsByCategory;
