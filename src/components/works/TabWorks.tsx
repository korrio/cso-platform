/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter } from "next/router";

const TabWorks = () => {
  const router = useRouter();
  const { pathname } = router; // Get the current path

  const menuList = [
    {
      name: "Malaria and other infectious diseases",
      slug: "/works/malaria-and-other-infectious-disease",
    },
    {
      name: "Migration and Health",
      slug: "/works/migration-and-health",
    },
    {
      name: "Climate Change and One health",
      slug: "/works/one-health-and-climate-change",
    },
    {
      name: "Gender Equity, Disability, and Social Inclusion (GEDSI)",
      slug: "/works/gender-equity-disability-and-social-inclusiveness-gedsi",
    },
    {
      name: "Community Led Monitoring (CLM)",
      slug: "/works/community-led-monitoring-clm",
    },
    {
      name: "Prevention of Sexual Exploitation, Abuse, and Harassment (PSEAH)",
      slug: "/works/prevention-of-sexual-exploitation-abuse-and-harassment-pseah",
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

export default TabWorks;
