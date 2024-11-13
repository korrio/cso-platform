/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter } from "next/router";

const TabWorks = () => {
  const router = useRouter();
  const { asPath } = router; // Get the current path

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
      <div className="flex-col items-start md:gap-3 flex justify-center w-full">
        {menuList.map((item, index) => (
          <Link
            key={index}
            href={item.slug}
            className={`py-2 w-full border-b text-base leading-[17.60px] ${
              asPath === item.slug ? "text-[#e9194b] font-bold border-[#e9194b]" : "text-black font-extralight border-[#ffc50c]"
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
