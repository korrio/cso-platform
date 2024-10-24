/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter } from "next/router";

const TabAboutUs = () => {
  const router = useRouter();
  const { pathname } = router; // Get the current path

  const menuList = [
    {
      name: "About Us",
      slug: "/about-us",
    },
    {
      name: "Goal & Objectives",
      slug: "/about-us/goal-objectives",
    },
    {
      name: "Governance",
      slug: "/about-us/governance",
    },
    {
      name: "Networking",
      slug: "/about-us/networking",
    },
  ];

  return (
    <div className="container max-w-7xl">
      <div className="flex-col md:flex-row items-start md:gap-3 flex justify-center w-full border-b">
        {menuList.map((item, index) => (
          <Link
            key={index}
            href={item.slug}
            className={`flex justify-start items-start p-4 w-full md:w-auto ${
              pathname === item.slug ? "font-bold" : ""
            }`} // Add 'font-bold' if the path matches
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TabAboutUs;
