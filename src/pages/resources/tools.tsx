/* eslint-disable react/jsx-no-undef */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import MainLayout from "@/layouts/MainLayout";
import { formatDate } from "@/utils/formattedDate";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export interface FileAttributes {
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

export interface ToolAttributes {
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
  };
}

export interface CategoryAttributes {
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

export default function Tools() {
  const [categories, setCategories] = useState<CategoryAttributes[]>([]);
  const customOrder = [
    "Malaria and other infectious diseases",
    "Migration and Health",
    "One Health and Climate Change",
    "Gender Equity, Disability, and Social Inclusion (GEDSI)",
    "Community Led Monitoring (CLM)",
    "Prevention of Sexual Exploitation, Abuse, and Harassment (PSEAH)",
  ];

  useEffect(() => {
    const getDetails = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tool-categories?populate[0]=tools&populate[1]=tools.file`,
        {
          method: "GET",
        }
      );
      const data = await res.json();
      setCategories(data.data);
    };
    getDetails();
  }, []);

  return (
    <MainLayout>
      <div className="py-6 px-5">
        <div className="container max-w-7xl px-5">
          <h2 className="text-black text-[40px] font-medium  leading-[44px] mb-2">
            Tools Download
          </h2>
        </div>
      </div>
      <div className="px-5 py-6">
        <div className="container max-w-7xl">
          {categories.length > 0 ? (
            categories.map((category) => (
              <div key={category.id} className="mb-8">
                <h2 className="text-black text-xl mb:text-3xl font-light mb-4 px-5">
                  {category.attributes.title}
                </h2>
                {category.attributes.tools?.data.length > 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 px-5">
                    {category.attributes.tools.data
                      .sort(
                        (a, b) =>
                          (customOrder.indexOf(a.attributes.title) !== -1
                            ? customOrder.indexOf(a.attributes.title)
                            : Infinity) -
                          (customOrder.indexOf(b.attributes.title) !== -1
                            ? customOrder.indexOf(b.attributes.title)
                            : Infinity)
                      )
                      .map((tool) => (
                        <Link
                          href={
                            tool.attributes.file?.data?.attributes?.url
                              ? `${process.env.NEXT_PUBLIC_API_URL}${tool.attributes.file.data.attributes.url}`
                              : "#"
                          }
                          className="flex-col justify-start items-start gap-3 inline-flex w-full"
                          target="_blank"
                          rel="noopener noreferrer"
                          key={tool.id}
                        >
                          <div className="self-stretch flex-col justify-start items-start gap-2.5 flex">
                            <div className="w-full overflow-hidden">
                              <Image
                                src="/600x400.jpg"
                                layout="responsive"
                                width={600}
                                height={800}
                                className="object-cover aspect-[3/4] w-full h-auto"
                                alt="Picture of the author"
                              />
                            </div>
                          </div>
                          <div className="self-stretch h-[60px] text-[#21272a] text-lg font-medium line-clamp-2">
                            {tool.attributes.title}
                          </div>
                          <div className="self-stretch text-[#818285] text-base font-normal ">
                            4 Minutes .{" "}
                          </div>
                          <div className="self-stretch justify-between items-end inline-flex">
                            <div className="text-[#818285] text-sm font-normal  leading-[21px]">
                              {formatDate(tool.attributes.publishedAt)}
                            </div>
                            <button className="text-[#0277b9] text-base font-normal  underline">
                              READ MORE
                            </button>
                          </div>
                        </Link>
                      ))}
                  </div>
                ) : (
                  <p className="text-gray-400 mt-4 px-5">No tools available</p>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-500 px-5">No categories found</p>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
