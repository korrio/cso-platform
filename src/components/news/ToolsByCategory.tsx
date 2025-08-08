import { useEffect, useState } from "react";
import Spinner from "../Spinner";
import Image from "next/image";
import Link from "next/link";

interface Props {
  limit?: number;
  type?: string;
}

interface Media {
  id: number;
  attributes: {
    url: string;
  };
}

interface FileAttributes {
  id: number;
  attributes: {
    name: string;
    alternativeText: string | null;
    caption: string | null;
    width: number | null;
    height: number | null;
    formats: unknown | null;
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl: string | null;
    provider: string;
    provider_metadata: unknown | null;
    createdAt: string;
    updatedAt: string;
  };
}

interface ToolAttributes {
  id: number;
  attributes: {
    title: string;
    slug: string;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    file: {
      data: FileAttributes;
    };
    image: {
      data: Media; // Image can be null if not available
    };
  };
}

interface CategoryAttributes {
  id: number;
  attributes: {
    title: string;
    slug: string;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    tools: {
      data: ToolAttributes[];
    };
  };
}

const ToolsByCategory: React.FC<Props> = ({
  limit,
  type = "large-image",
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [tools, setTools] = useState<ToolAttributes[]>([]);

  useEffect(() => {
    const getDetails = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tool-categories?populate[0]=tools&populate[1]=tools.file&populate[2]=tools.image`,
        {
          method: "GET",
        }
      );
      const data = await res.json();
      
      // Flatten all tools from all categories and sort by publishedAt
      const allTools: ToolAttributes[] = [];
      data.data.forEach((category: CategoryAttributes) => {
        if (category.attributes.tools?.data) {
          allTools.push(...category.attributes.tools.data);
        }
      });
      
      // Sort by publishedAt descending and apply limit only if specified
      let sortedTools = allTools
        .sort((a, b) => new Date(b.attributes.publishedAt).getTime() - new Date(a.attributes.publishedAt).getTime());
      
      if (limit) {
        sortedTools = sortedTools.slice(0, limit);
      }
      
      setTools(sortedTools);
      setIsLoading(false);
    };
    getDetails();
  }, [limit]);

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <>
      {type === "large-image" ? (
        <div className="grid grid-cols-1 gap-4">
          {tools.slice(1).map((tool, index) => (
            <Link
              href={`/tools/${tool.attributes.slug}`}
              className="flex-col justify-start items-start gap-3 inline-flex w-full hover:shadow-lg transition-shadow rounded-lg overflow-hidden border border-gray-200"
              key={tool.id}
            >
              <div className="w-full overflow-hidden">
                <Image
                  src={
                    tool.attributes.image.data !== null
                      ? `${process.env.NEXT_PUBLIC_API_URL}${tool.attributes.image.data.attributes.url}`
                      : "/600x400.jpg"
                  }
                  width={800}
                  height={533}
                  className="object-cover aspect-[3/2] w-full h-auto"
                  alt={tool.attributes.title}
                  quality={100}
                  priority={index < 2}
                />
              </div>
              <div className="p-4 w-full">
                <h3 className="text-[#21272a] text-base font-medium line-clamp-2 mb-3">
                  {tool.attributes.title}
                </h3>
                <div className="flex justify-between items-center">
                  <div className="text-[#818285] text-sm font-normal">
                    {new Date(tool.attributes.publishedAt).toLocaleDateString()}
                  </div>
                  <div className="text-[#0277b9] text-sm font-normal underline">
                    READ MORE
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {tools.slice(1).map((tool, index) => (
            <Link
              href={`/tools/${tool.attributes.slug}`}
              className="flex-col justify-start items-start gap-3 inline-flex w-full"
              key={tool.id}
            >
              <div className="self-stretch flex-col justify-start items-start gap-2.5 flex">
                <div className="w-full overflow-hidden">
                  <Image
                    src={
                      tool.attributes.image.data !== null
                        ? `${process.env.NEXT_PUBLIC_API_URL}${tool.attributes.image.data.attributes.url}`
                        : "/600x400.jpg"
                    }
                    width={800}
                    height={1067}
                    className="object-cover aspect-[3/4] w-full h-auto"
                    alt={tool.attributes.title}
                    quality={100}
                    priority={index < 2}
                  />
                </div>
              </div>
              <div className="self-stretch h-[60px] text-[#21272a] text-lg font-medium line-clamp-2">
                {tool.attributes.title}
              </div>
              <div className="self-stretch justify-between items-end inline-flex">
                <div className="text-[#818285] text-sm font-normal leading-[21px]">
                  {new Date(tool.attributes.publishedAt).toLocaleDateString()}
                </div>
                <button className="text-[#0277b9] text-base font-normal underline">
                  READ MORE
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default ToolsByCategory;