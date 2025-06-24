/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter } from "next/router";

import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";
import { useState } from "react";

type MenuItem = {
  name: string;
  slug: string;
};

const menuList: MenuItem[] = [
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

const menuList2: MenuItem[] = [
  {
    name: "Committee",
    slug: "/about-us/one-health-and-climate-change-committee",
  },
];

// Merge the two arrays into a new array
const mergedMenuList: MenuItem[] = [...menuList, ...menuList2];

const TabAboutUs = () => {
  const router = useRouter();
  const { asPath } = router; // Get the current path
  const [selected, setSelected] = useState(mergedMenuList[0]);

  const handleSelectChange = (item: MenuItem) => {
    setSelected(item);
    router.push(item.slug);
  };

  return (
    <div className="container max-w-7xl">
      <div className="px-3 py-2 bg-[#ffc50c] justify-start items-center mb-4 hidden md:block">
        <div className="grow shrink basis-0 text-white text-base font-bold leading-none">
          About CSO Platform
        </div>
      </div>
      <div className="flex-col items-start md:gap-3 md:flex justify-center w-full hidden mb-4">
        {menuList.map((item, index) => (
          <Link
            key={index}
            href={item.slug}
            className={`py-2 w-full border-b text-base leading-[17.60px] ${
              asPath === item.slug
                ? "text-[#e9194b] font-bold border-[#e9194b]"
                : "text-black font-normal border-[#ffc50c]"
            }`} // Add 'font-bold' if the path matches
          >
            {item.name}
          </Link>
        ))}
      </div>
      <div className="px-3 py-2 bg-[#ffc50c] justify-start items-center mb-4 hidden md:block">
        <div className="grow shrink basis-0 text-white text-base font-bold leading-none">
        One Health and Climate Change
        </div>
      </div>
      <div className="flex-col items-start md:gap-3 md:flex justify-center w-full hidden">
        {menuList2.map((item, index) => (
          <Link
            key={index}
            href={item.slug}
            className={`py-2 w-full border-b text-base leading-[17.60px] ${
              asPath === item.slug
                ? "text-[#e9194b] font-bold border-[#e9194b]"
                : "text-black font-normal border-[#ffc50c]"
            }`} // Add 'font-bold' if the path matches
          >
            {item.name}
          </Link>
        ))}
      </div>
      <div className="flex md:hidden">
        <Listbox value={selected} onChange={handleSelectChange}>
          <ListboxButton
            className={clsx(
              "relative block w-full border border-[#0283cb] rounded bg-white py-4 px-4 text-left text-base font-light text-black",
              "focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25"
            )}
          >
            {selected.name}
            <ChevronDownIcon
              className="group pointer-events-none absolute top-5 right-2.5 size-5 fill-[#21272a]"
              aria-hidden="true"
            />
          </ListboxButton>
          <ListboxOptions
            anchor="bottom"
            transition
            className={clsx(
              "w-[var(--button-width)] rounded border border-[#0283cb] bg-white p-1 [--anchor-gap:var(--spacing-1)] focus:outline-none",
              "transition duration-100 ease-in data-[leave]:data-[closed]:opacity-0"
            )}
          >
            {mergedMenuList.map((item) => (
              <ListboxOption
                key={item.slug}
                value={item}
                className="group flex cursor-default items-center gap-2 rounded-lg py-2 px-4 select-none data-[focus]:bg-white/10"
              >
                <div className="text-base font-light text-black">
                  {item.name}
                </div>
              </ListboxOption>
            ))}
          </ListboxOptions>
        </Listbox>
      </div>
    </div>
  );
};

export default TabAboutUs;
