'use client';

import { Arrows, Icons, IconsData } from '@/src/assets/icons';
import { NavItems } from '@/src/libs/routes/navigation.route';
import { useAuthStore } from '@/src/store';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import Link from 'next/link';
import { useState } from 'react';
import { CustomImage } from '../../design/image.component';
import {
  BacAiDropdown_Item,
  BacAiNavItem,
  Dropdown_image,
  Dropdown_Item,
  MobileNavItem,
  MultimediaNavItem,
  SingleNavItem,
} from './header';

export default function Navbar() {
  const { userInfo } = useAuthStore();
  const [animationParent] = useAutoAnimate();
  const [isSideMenuOpen, setSideMenue] = useState(false);
  const navItems = NavItems();

  function openSideMenu() {
    setSideMenue(true);
  }

  function closeSideMenu() {
    setSideMenue(false);
  }

  return (
    <div className="sticky top-0 mx-auto flex w-full justify-between px-8 py-3 text-14 bg-main z-50">
      {/* left side  */}
      <section
        ref={animationParent}
        className="flex items-center justify-between w-full"
      >
        {/* logo */}
        <Link href="/">
          <CustomImage
            src="/logo.svg"
            alt="logo"
            height={80}
            width={120}
            className="transition-transform duration-300 ease-in-out hover:scale-90"
          />
        </Link>

        <MobileNav
          closeSideMenu={closeSideMenu}
          isSideMenuOpen={isSideMenuOpen}
        />

        {/* Nav items */}
        <div className="hidden md:flex items-center justify-center grow gap-8 transition-all">
          {navItems.map((d, i) => (
            <div key={i} className="relative group py-3 text-14 transition-all">
              <p className="flex cursor-pointer font-semibold items-center gap-2 text-white">
                <span className="relative">
                  {d.label}
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-albert-warning transition-all duration-300 group-hover:w-full" />
                </span>
                {d.children && (
                  <Arrows.ChevronDown className="rotate-180 font-bold w-3 transition-all group-hover:rotate-0 group-hover:text-primary-50" />
                )}
              </p>
              {/* dropdown */}
              {d.children && (
                <div className="absolute z-50 top-full left-0 hidden flex-col gap-1 bg-primary-500 py-3 transition-all group-hover:flex">
                  {d.children.map((ch, i) => (
                    <Link
                      key={i}
                      href={ch.link ?? '#'}
                      className="flex cursor-pointer items-center py-1 pr-8 text-white hover:text-primary-50"
                    >
                      <span className="whitespace-nowrap pl-3">{ch.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="relative group py-2 text-14 transition-all">
            <Link
              href="/news"
              className="flex cursor-pointer font-semibold items-center gap-2 text-white"
            >
              <span className="relative">
                Tin Tức
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-primary-50 transition-all duration-300 group-hover:w-full" />
              </span>
              <Arrows.ChevronDown className="rotate-180 w-3 transition-all group-hover:rotate-0 group-hover:text-primary-50" />
            </Link>
            <div className="absolute z-50 top-full left-0 hidden flex-col gap-1 bg-primary-500 py-3 px-4 transition-all group-hover:flex">
              <Dropdown_Item modal="news" href="news" />
            </div>
          </div>

          <div className="relative group py-2 text-14 transition-all">
            <Link
              href="/missions"
              className="flex cursor-pointer font-semibold items-center gap-2 text-white"
            >
              <span className="relative">
                Sứ Vụ
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-primary-50 transition-all duration-300 group-hover:w-full" />
              </span>
              <Arrows.ChevronDown className="rotate-180 w-3 transition-all group-hover:rotate-0 group-hover:text-primary-50" />
            </Link>
            <div className="absolute z-50 top-full left-0 hidden flex-col gap-1 bg-primary-500 py-3 px-4 transition-all group-hover:flex">
              <Dropdown_Item modal="mission" href="missions" />
            </div>
          </div>

          <div className="relative group py-3 text-14 transition-all">
            <Link
              href="/blogs"
              className="flex cursor-pointer font-semibold items-center gap-2 text-white"
            >
              <span className="relative">
                Giáo Hội
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-primary-50 transition-all duration-300 group-hover:w-full" />
              </span>
              <Arrows.ChevronDown className="rotate-180 w-3 transition-all group-hover:rotate-0 group-hover:text-primary-50" />
            </Link>
            <div className="absolute z-50 top-full left-0 hidden flex-col gap-1 bg-primary-500 py-3 px-4 transition-all group-hover:flex">
              <Dropdown_Item modal="blog" href="blogs" />
            </div>
          </div>
          <div className="relative group py-3 text-14 transition-all">
            <div className="flex cursor-pointer font-semibold items-center gap-2 text-white">
              <span className="relative">
                Bác Ái
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-albert-warning transition-all duration-300 group-hover:w-full" />
              </span>
              <Arrows.ChevronDown className="rotate-180 w-3 transition-all group-hover:rotate-0 group-hover:text-albert-warning" />
            </div>
            <div className="absolute z-50 top-full left-0 hidden flex-col gap-1 bg-primary-500 py-3 px-4 transition-all group-hover:flex">
              <BacAiDropdown_Item />
            </div>
          </div>
          <div className="relative group py-3 text-14 transition-all">
            <Link
              href="/documents"
              className="flex cursor-pointer font-semibold items-center gap-2 text-white"
            >
              <span className="relative">
                Tư Liệu
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-primary-50 transition-all duration-300 group-hover:w-full" />
              </span>
              <Arrows.ChevronDown className="rotate-180 w-3 transition-all group-hover:rotate-0 group-hover:text-primary-50" />
            </Link>
            <div className="absolute z-50 top-full left-0 hidden flex-col gap-1 bg-primary-500 py-3 px-4 transition-all group-hover:flex">
              <Dropdown_Item modal="document" href="documents" />
            </div>
          </div>
          <div className="relative group py-3 text-14 transition-all">
            <Link
              href="/gallery"
              className="flex cursor-pointer font-semibold items-center gap-2 text-white"
            >
              <span className="relative">
                Thư Viện
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-primary-50 transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
          </div>
        </div>

        {/* right side data */}
        <section className="hidden md:flex items-center gap-8">
          {userInfo ? (
            <Dropdown_image /> // Show dropdown if user is logged in
          ) : (
            <Link href="/login">
              <button className="h-fit rounded-md bg-white px-4 py-2 text-main font-bold transition-colors duration-300 ease-in-out hover:bg-primary-50">
                Đăng Nhập
              </button>
            </Link>
          )}
        </section>

        <Icons.Menu
          onClick={openSideMenu}
          className="cursor-pointer text-4xl md:hidden text-white"
        />
      </section>
    </div>
  );
}

function MobileNav({
  closeSideMenu,
  isSideMenuOpen,
}: {
  closeSideMenu: () => void;
  isSideMenuOpen: boolean;
}) {
  const [animationParent] = useAutoAnimate();
  const navItems = NavItems();
  const { userInfo, logout } = useAuthStore() || {};
  const [open, setOpen] = useState(false);

  // Quản lý trạng thái mở/đóng của các dropdown
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (id: string) => {
    setOpenDropdown((prev) => (prev === id ? null : id)); // Nếu đang mở thì đóng, nếu không thì mở mục đó
  };

  return (
    <>
      <div
        className={`fixed left-0 top-0 flex h-full min-h-screen w-full md:hidden bg-black/50 transition-all duration-300 ${isSideMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={closeSideMenu}
      >
        <div
          className={`h-full w-[65%] bg-primary-500 text-white px-4 py-4 transition-transform duration-300 ${isSideMenuOpen ? 'translate-x-0' : 'translate-x-full'} ml-auto`}
        >
          <section className="flex justify-end">
            <IconsData.AiOutlineClose
              onClick={closeSideMenu}
              className="cursor-pointer text-4xl"
            />
          </section>
          <div className="flex flex-col text-14 text-white gap-2 transition-all">
            {/* Loop through navItems */}
            {navItems.map((d, i) => (
              <SingleNavItem
                key={i}
                label={d.label}
                closeSideMenu={closeSideMenu}
              >
                {d.children}
              </SingleNavItem>
            ))}

            {/* Mục "Tin Tức" với dropdown */}
            <Link
              ref={animationParent}
              href="/news"
              className="relative px-2 py-3 transition-all"
              onClick={(e) => {
                e.stopPropagation();

                toggleDropdown('Tin Tức'); // Toggle trạng thái "Tin Tức"
              }}
            >
              <p className="flex cursor-pointer items-center gap-2 text-white">
                <span>Tin Tức</span>
                <Arrows.ChevronDown
                  className={`transition-all ${openDropdown === 'Tin Tức' ? 'rotate-180' : ''}`} // Điều chỉnh mũi tên
                />
              </p>

              {/* Hiển thị dropdown khi openDropdown === 'Tin Tức' */}
              {openDropdown === 'Tin Tức' && (
                <div className="w-auto flex-col flex overflow-hidden transition-all">
                  <MobileNavItem
                    model="news"
                    href="news"
                    closeSideMenu={closeSideMenu}
                  />
                </div>
              )}
            </Link>

            {/* Mục "Giáo Hội" với dropdown */}
            <Link
              ref={animationParent}
              href="/missions"
              className="relative px-2 py-3 transition-all"
              onClick={(e) => {
                e.stopPropagation();
                toggleDropdown('Sứ Vụ'); // Toggle trạng thái "Giáo Hội"
              }}
            >
              <p className="flex cursor-pointer items-center gap-2 text-white hover:text-yellow-500">
                <span>Sứ Vụ</span>
                <Arrows.ChevronDown
                  className={`transition-all ${openDropdown === 'Sứ Vụ' ? 'rotate-180' : ''}`} // Điều chỉnh mũi tên
                />
              </p>

              {/* Hiển thị dropdown khi openDropdown === 'Giáo Hội' */}
              {openDropdown === 'Sứ Vụ' && (
                <div className="w-auto flex-col flex overflow-hidden transition-all">
                  <MobileNavItem
                    model="mission"
                    href="missions"
                    closeSideMenu={closeSideMenu}
                  />
                </div>
              )}
            </Link>

            {/* Mục "Giáo Hội" với dropdown */}
            <Link
              ref={animationParent}
              href="/blogs"
              className="relative px-2 py-3 transition-all"
              onClick={(e) => {
                e.stopPropagation();
                toggleDropdown('Giáo Hội'); // Toggle trạng thái "Giáo Hội"
              }}
            >
              <p className="flex cursor-pointer items-center gap-2 text-white hover:text-yellow-500">
                <span>Giáo Hội</span>
                <Arrows.ChevronDown
                  className={`transition-all ${openDropdown === 'Giáo Hội' ? 'rotate-180' : ''}`} // Điều chỉnh mũi tên
                />
              </p>

              {/* Hiển thị dropdown khi openDropdown === 'Giáo Hội' */}
              {openDropdown === 'Giáo Hội' && (
                <div className="w-auto flex-col flex overflow-hidden transition-all">
                  <MobileNavItem
                    model="blog"
                    href="blogs"
                    closeSideMenu={closeSideMenu}
                  />
                </div>
              )}
            </Link>
            {/* Mục "Bác Aí " với dropdown */}
            <div
              ref={animationParent}
              className="relative px-2 py-3 transition-all"
              onClick={(e) => {
                e.stopPropagation();
                toggleDropdown('Bác Aí'); // Toggle trạng thái "Giáo Hội"
              }}
            >
              <p className="flex cursor-pointer items-center gap-2 text-white hover:text-yellow-500">
                <span>Bác Ái</span>
                <Arrows.ChevronDown
                  className={`transition-all ${openDropdown === 'Bác Aí' ? 'rotate-180' : ''}`} // Điều chỉnh mũi tên
                />
              </p>

              {/* Hiển thị dropdown khi openDropdown === 'Giáo Hội' */}
              {openDropdown === 'Bác Aí' && (
                <div className="w-auto flex-col flex overflow-hidden transition-all">
                  <BacAiNavItem closeSideMenu={closeSideMenu} />
                </div>
              )}
            </div>

            {/* Mục "Tư Liệu" với dropdown */}
            <Link
              ref={animationParent}
              href="/documents"
              className="relative px-2 py-3 transition-all"
              onClick={(e) => {
                e.stopPropagation();
                toggleDropdown('Tư Liệu'); // Toggle trạng thái "Giáo Hội"
              }}
            >
              <p className="flex cursor-pointer items-center gap-2 text-white hover:text-yellow-500">
                <span>Tư Liệu</span>
                <Arrows.ChevronDown
                  className={`transition-all ${openDropdown === 'Tư Liệu' ? 'rotate-180' : ''}`} // Điều chỉnh mũi tên
                />
              </p>

              {/* Hiển thị dropdown khi openDropdown === 'Tư Liệu' */}
              {openDropdown === 'Tư Liệu' && (
                <div className="w-auto flex-col flex overflow-hidden transition-all">
                  <MobileNavItem
                    model="document"
                    href="documents"
                    closeSideMenu={closeSideMenu}
                  />
                </div>
              )}
            </Link>

            {/* Mục "Bác Aí " với dropdown */}
            <div
              ref={animationParent}
              className="relative px-2 py-3 transition-all"
              onClick={(e) => {
                e.stopPropagation();
                toggleDropdown('Media'); // Toggle trạng thái "Giáo Hội"
              }}
            >
              <p className="flex cursor-pointer items-center gap-2 text-white hover:text-yellow-500">
                <span>Media</span>
                <Arrows.ChevronDown
                  className={`transition-all ${openDropdown === 'Media' ? 'rotate-180' : ''}`} // Điều chỉnh mũi tên
                />
              </p>

              {/* Hiển thị dropdown khi openDropdown === 'Giáo Hội' */}
              {openDropdown === 'Media' && (
                <div className="w-auto flex-col flex overflow-hidden transition-all">
                  <MultimediaNavItem closeSideMenu={closeSideMenu} />
                </div>
              )}
            </div>
          </div>

          {userInfo ? (
            <section className="flex flex-col gap-6 mt-6 items-center">
              <Link
                className="w-full max-w-[200px] rounded-xl border-2 border-neutral-400 px-4 py-2 text-white transition-all hover:border-black hover:text-black/90"
                href="/profile"
              >
                Thông tin cá nhân
              </Link>

              <button className="w-full max-w-[200px] rounded-xl border-2 border-neutral-400 px-4 py-2 text-white transition-all hover:border-black hover:text-black/90">
                <Link href="/community" className="whitespace-nowrap">
                  Cộng Đoàn
                </Link>
              </button>

              <button
                className="w-full max-w-[200px] rounded-xl bg-blue-500 px-4 py-2 text-white transition-all hover:bg-blue-600"
                onClick={() => {
                  logout();
                  closeSideMenu();
                }}
              >
                Đăng xuất
              </button>
            </section>
          ) : (
            <section className="flex flex-col gap-6 mt-6 items-center">
              <Link
                href="/login"
                className="h-fit text-neutral-400 transition-all hover:text-primary-50"
              >
                Đăng nhập
              </Link>
              <Link
                href="/register"
                className="w-full max-w-[200px] rounded-xl border-2 border-neutral-400 px-4 py-2 text-neutral-400 transition-all hover:border-black hover:text-primary-50"
              >
                Đăng ký
              </Link>
            </section>
          )}
        </div>
      </div>
      {/* <ProfileDrawer
        open={open}
        onClose={() => setOpen(false)}
        userInfo={userInfo}
      /> */}
    </>
  );
}
