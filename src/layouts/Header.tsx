/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import { Dialog, DialogPanel } from "@headlessui/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

const Header = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [subMenu, setSubMenu] = useState<{ name: string; slug: string }[]>([]);
  const [titleSubMenu, setTitleSubMenu] = useState<string>("");
  const router = useRouter();

  const toggleMenu = () => {
    setIsOpen((prevState) => !prevState);
  };

  // Automatically close the menu when the route changes
  useEffect(() => {
    const handleRouteChange = () => setIsOpen(false);
    router.events.on("routeChangeComplete", handleRouteChange);

    // Cleanup listener on component unmount
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router]);

  const menuList = [
    {
      name: "About Us",
      slug: "/about-us",
    },
    {
      name: "Our Work",
      slug: "",
      subMenu: [
        {
          name: "Malaria and other infectious diseases",
          slug: "/works/malaria-and-other-infectious-diseases",
        },
        {
          name: "Migration and Health",
          slug: "/works/migration-and-health",
        },
        {
          name: "One Health and Climate Change",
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
      ],
    },
    {
      name: "Resources & Tools",
      slug: "",
      subMenu: [
        {
          name: "Tools",
          slug: "/resources/tools",
        },
        {
          name: "Reports",
          slug: "/resources/reports",
        },
        {
          name: "Community Stories",
          slug: "/resources/community-stories",
        },
      ],
    },
    {
      name: "News & Updates",
      slug: "/news",
    },
    {
      name: "Contact",
      slug: "/contact",
    },
  ];

  return (
    <>
      <div className="px-5 py-5">
        <div className="container max-w-7xl flex items-center justify-between gap-2">
          <div className="h-[64px] relative">
            <Link href={"/"}>
              <img src="/csologo.svg" className="h-16" alt="Company Logo" />
            </Link>
          </div>
          <button
            onClick={toggleMenu}
            className="justify-start items-center gap-2 flex"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22 18.0048C22 18.5544 21.5544 19 21.0048 19H12.9952C12.4456 19 12 18.5544 12 18.0048C12 17.4552 12.4456 17.0096 12.9952 17.0096H21.0048C21.5544 17.0096 22 17.4552 22 18.0048Z"
                fill="black"
              />
              <path
                d="M22 12.0002C22 12.5499 21.5544 12.9954 21.0048 12.9954H2.99519C2.44556 12.9954 2 12.5499 2 12.0002C2 11.4506 2.44556 11.0051 2.99519 11.0051H21.0048C21.5544 11.0051 22 11.4506 22 12.0002Z"
                fill="black"
              />
              <path
                d="M21.0048 6.99039C21.5544 6.99039 22 6.54482 22 5.99519C22 5.44556 21.5544 5 21.0048 5H8.99519C8.44556 5 8 5.44556 8 5.99519C8 6.54482 8.44556 6.99039 8.99519 6.99039H21.0048Z"
                fill="black"
              />
            </svg>
            <div className="text-black text-base font-bold  leading-tight">
              Menu
            </div>
          </button>
        </div>
      </div>
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        <div className="fixed inset-0 flex w-screen items-center justify-center">
          <DialogPanel className="w-full space-y-4 border bg-white pb-12 h-full min-h-full bg-[url('/menu-resources-bg.png')] bg-no-repeat bg-top">
            <div className="px-5 py-5">
              <div className="container max-w-7xl flex items-center justify-between gap-2">
                <div className="h-[64px] relative">
                  <Link href={"/"}>
                    <img
                      src="/csologo.svg"
                      className="h-16"
                      alt="Company Logo"
                    />
                  </Link>
                </div>
                <button
                  onClick={toggleMenu}
                  className="justify-start items-center gap-2 flex"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g>
                      <g>
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M17.3174 2.6825C17.3756 2.74056 17.4218 2.80953 17.4533 2.88546C17.4848 2.96139 17.501 3.04279 17.501 3.125C17.501 3.20721 17.4848 3.28861 17.4533 3.36454C17.4218 3.44047 17.3756 3.50944 17.3174 3.5675L3.5674 17.3175C3.45004 17.4349 3.29087 17.5008 3.1249 17.5008C2.95893 17.5008 2.79975 17.4349 2.6824 17.3175C2.56504 17.2001 2.49911 17.041 2.49911 16.875C2.49911 16.709 2.56504 16.5499 2.6824 16.4325L16.4324 2.6825C16.4905 2.6243 16.5594 2.57812 16.6354 2.54661C16.7113 2.5151 16.7927 2.49888 16.8749 2.49888C16.9571 2.49888 17.0385 2.5151 17.1144 2.54661C17.1904 2.57812 17.2593 2.6243 17.3174 2.6825Z"
                          fill="#212529"
                        />
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M2.6824 2.6825C2.62419 2.74056 2.57801 2.80953 2.54651 2.88546C2.515 2.96139 2.49878 3.04279 2.49878 3.125C2.49878 3.20721 2.515 3.28861 2.54651 3.36454C2.57801 3.44047 2.62419 3.50944 2.6824 3.5675L16.4324 17.3175C16.5498 17.4349 16.7089 17.5008 16.8749 17.5008C17.0409 17.5008 17.2 17.4349 17.3174 17.3175C17.4348 17.2001 17.5007 17.041 17.5007 16.875C17.5007 16.709 17.4348 16.5499 17.3174 16.4325L3.5674 2.6825C3.50934 2.6243 3.44037 2.57812 3.36444 2.54661C3.28851 2.5151 3.20711 2.49888 3.1249 2.49888C3.04269 2.49888 2.96129 2.5151 2.88535 2.54661C2.80942 2.57812 2.74045 2.6243 2.6824 2.6825Z"
                          fill="#212529"
                        />
                      </g>
                    </g>
                  </svg>

                  <div className="text-black text-base font-bold  leading-tight">
                    Close
                  </div>
                </button>
              </div>
            </div>
            <div className="px-5 overflow-auto">
              <div className="container max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-[#818285] text-xl lg:text-2xl pb-4 font-extralight  leading-[28.80px] lg:pb-8">
                      Menu
                    </div>
                    {menuList.map((menu, index) =>
                      menu.subMenu ? (
                        <button
                          className="block text-black text-xl lg:text-5xl font-bold  lg:leading-[57.60px] mb-2 lg:mb-4 border-b-2 border-transparent hover:text-[#E9194B] hover:border-b-2 hover:border-[#e9194b]"
                          onClick={() => {
                            setSubMenu(menu.subMenu);
                            setTitleSubMenu(menu.name);
                          }}
                          key={index}
                        >
                          {menu.name}
                        </button>
                      ) : (
                        <div key={index} className="mb-2 lg:mb-4">
                          <Link
                            className="inline text-black text-xl lg:text-5xl font-bold  lg:leading-[57.60px] border-b-2 border-transparent hover:text-[#E9194B] hover:border-b-2 hover:border-[#e9194b]"
                            href={menu.slug}
                          >
                            {menu.name}
                          </Link>
                        </div>
                      )
                    )}
                  </div>
                  <div>
                    <div className="text-[#818285] text-lg lg:text-2xl pb-4 font-extralight  leading-[28.80px] lg:pb-8">
                      {titleSubMenu}
                    </div>
                    {subMenu.map((menu, index) => (
                      <div key={index}>
                        <Link
                          className="inline-block text-black text-base mb-3 lg:text-3xl font-light lg:mb-5 border-b-2 border-transparent hover:text-[#E9194B] hover:border-b-2 hover:border-[#e9194b]"
                          href={menu.slug}
                        >
                          {menu.name}
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
};

export default Header;
