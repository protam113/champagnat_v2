'use client';

// import ProfileDrawer from '@/components/drawer/ProfileDrawer';
import { Arrows, SocicalIcons } from '@/src/assets/icons';
import { AboutDetail } from '@/src/libs/response/aboutLib';
import { CategoryList } from '@/src/libs/response/categoryLib';
import { useAuthStore } from '@/src/store';
import { NavItem, SocialIconProps } from '@/src/types';
import { CategoryResponse } from '@/src/types/responses/category/data.response';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import Link from 'next/link';
import { useState } from 'react';
import { UserAvatar } from '../../design/avatar.design';

const SocialIcon: React.FC<SocialIconProps> = ({
  href,
  IconComponent,
  title,
}) => (
  <div className="tooltip" title={title}>
    <div className="bg-secondary-500 p-1 rounded-full hover:bg-primary-500">
      <a target="_blank" rel="noopener noreferrer" href={href}>
        <IconComponent size={24} color="white" />
      </a>
    </div>
  </div>
);

export const TopHeader = () => {
  const { about, isLoading, isError } = AboutDetail(0);

  return (
    <div className="w-full px-5 mx-auto flex items-center justify-between py-4 text-black lg:text-14 text-12 bg-white">
      <div className="flex items-center gap-1">
        <SocicalIcons.MdOutlineMail className="h-5 w-5" />
        {isLoading ? (
          <span className="inline-block h-4 w-48 bg-gray-200 animate-pulse rounded ml-1" />
        ) : isError ? (
          'maristvietnam@gmail.com'
        ) : (
          about?.email
        )}
        <SocicalIcons.FaPhoneVolume className="ml-5" />
        {isLoading ? (
          <span className="inline-block h-4 w-40 bg-gray-200 animate-pulse rounded ml-1" />
        ) : isError ? (
          '0384543634 - 0345817993'
        ) : (
          about?.phone
        )}
      </div>
      <div className="items-center gap-2 cursor-pointer hidden lg:flex">
        <SocialIcon
          href="https://www.facebook.com/groups/345937739645973"
          IconComponent={SocicalIcons.PiFacebookLogoBold}
          title="Facebook - Marist Vietnam"
        />
        <SocialIcon
          href="https://www.facebook.com/fms.champagnat"
          IconComponent={SocicalIcons.BiLogoFacebook}
          title="Facebook - Marist World"
        />
        <SocialIcon
          href="https://www.youtube.com/champagnatorg"
          IconComponent={SocicalIcons.AiOutlineYoutube}
          title="YouTube"
        />
        <SocialIcon
          href="https://www.instagram.com/fms.champagnat/"
          IconComponent={SocicalIcons.RiInstagramLine}
          title="Instagram"
        />
        <SocialIcon
          href="https://champagnat.org/en/library/prayers/"
          IconComponent={SocicalIcons.PiHandsPrayingDuotone}
          title="Prayers"
        />
      </div>
    </div>
  );
};

export const Dropdown_image = () => {
  const { logout, userInfo } = useAuthStore();

  return (
    <>
      <div className="hidden md:flex items-center justify-center grow gap-10 transition-all">
        <div className="relative group px-2 py-3 transition-all">
          <p className="flex cursor-pointer font-bold items-center gap-2 text-white">
            <span className="relative flex items-center gap-2">
              <UserAvatar url={userInfo?.avatar?.url || '/logo_c.svg'} />
              {userInfo?.username || 'User'}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-primary-50 transition-all duration-300 group-hover:w-full" />
            </span>
            <Arrows.ChevronDown className="rotate-180 w-3 transition-all group-hover:rotate-0 group-hover:text-primary-50" />
          </p>
          {/* dropdown */}
          <div className="absolute z-50 top-full left-0 hidden flex-col gap-1 bg-primary-500 py-3 transition-all group-hover:flex">
            <div className="flex cursor-pointer items-center py-1 pr-8 text-white hover:text-primary-50">
              <Link href={`/profile`} className="whitespace-nowrap pl-3">
                Thông Tin Cá Nhân
              </Link>
            </div>

            <div className="flex cursor-pointer items-center py-1 pr-8 text-white hover:text-primary-50">
              <Link href="/community" className="whitespace-nowrap pl-3">
                Cộng Đoàn
              </Link>
            </div>

            {['admin', 'manager'].includes(userInfo?.role || '') && (
              <div className="flex cursor-pointer items-center py-1 pr-8 text-white hover:text-primary-50">
                <Link href="/portal" className="whitespace-nowrap pl-3">
                  Quản Trị Viên
                </Link>
              </div>
            )}
            <div
              className="flex cursor-pointer items-center py-1 pr-8 text-white hover:text-primary-50"
              onClick={() => {
                logout(); // Call logout function
              }}
            >
              <span className="whitespace-nowrap pl-3">Đăng Xuất</span>
            </div>
          </div>
        </div>
      </div>
      {/* <ProfileDrawer open={open} onClose={onClose} userInfo={userInfo} /> */}
    </>
  );
};
/*
Dropdown Item
*/
export const Dropdown_Item = ({
  modal,
  href,
}: {
  modal: any;
  href: string;
}) => {
  const [currentPage] = useState(1);
  const filters = {
    type: modal,
  };
  const { categories, isLoading, isError } = CategoryList(
    currentPage,
    filters,
    0
  );

  if (isLoading) return <span>Loading...</span>;
  if (isError) return null;

  return (
    <>
      {categories?.map((category: CategoryResponse) => (
        <Link
          key={category.id} // Thêm key duy nhất
          href={`/${href}/category/${category.slug}`}
          className="flex cursor-pointer items-center py-1 pr-8 text-white hover:text-primary-50"
        >
          {/* Danh mục sẽ chỉ hiển thị trong một dòng và dài ra khi cần */}
          <span className="whitespace-nowrap overflow-hidden text-ellipsis">
            {category.title}
          </span>
        </Link>
      ))}
    </>
  );
};
export const BacAiDropdown_Item = () => {
  return (
    <>
      <Link
        href="/projects"
        className="flex cursor-pointer items-center py-1 pr-8 text-white hover:text-albert-warning"
      >
        {/* Danh mục sẽ chỉ hiển thị trong một dòng và dài ra khi cần */}
        <span className="whitespace-nowrap overflow-hidden text-ellipsis">
          Dự Án
        </span>
      </Link>
      <Link
        href="/donation"
        className="flex cursor-pointer items-center py-1 pr-8 text-white hover:text-albert-warning"
      >
        {/* Danh mục sẽ chỉ hiển thị trong một dòng và dài ra khi cần */}
        <span className="whitespace-nowrap overflow-hidden text-ellipsis">
          Quyên Góp
        </span>
      </Link>
    </>
  );
};
/*
Multimedia Dropdown Item
*/
export const MultimediaDropdown_Item = () => {
  return (
    <>
      <Link
        href="/gallery"
        className="flex cursor-pointer items-center py-1 pr-8 text-white hover:text-primary-50"
      >
        {/* Danh mục sẽ chỉ hiển thị trong một dòng và dài ra khi cần */}
        <span className="whitespace-nowrap overflow-hidden text-ellipsis">
          Ảnh
        </span>
      </Link>
      <Link
        href="/thu_vien/thu_vien_video"
        className="flex cursor-pointer items-center py-1 pr-8 text-white hover:text-primary-50"
      >
        {/* Danh mục sẽ chỉ hiển thị trong một dòng và dài ra khi cần */}
        <span className="whitespace-nowrap overflow-hidden text-ellipsis">
          Video
        </span>
      </Link>
      <Link
        href="https://www.flickr.com/photos/fms_champagnat/collections?fbclid=IwY2xjawH2k6pleHRuA2FlbQIxMAABHUBVmKmWgdT2ThL06grdrqdcXrGE09hhmtlNwYf-LMN-kJ2R5ldeuIy4BA_aem_79VkDt8YUcOYRURmIO3OMQ"
        target="_blank"
        rel="noopener noreferrer"
        className="flex cursor-pointer items-center py-1 pr-8 text-white hover:text-primary-50"
      >
        {/* Danh mục sẽ chỉ hiển thị trong một dòng và dài ra khi cần */}
        <span className="whitespace-nowrap overflow-hidden text-ellipsis">
          Thư Viện Ảnh
        </span>
      </Link>
    </>
  );
};

// mobile}
export function SingleNavItem(d: NavItem & { closeSideMenu: any }) {
  const [animationParent] = useAutoAnimate();
  const [isItemOpen, setItem] = useState(false);

  function toggleItem(e: React.MouseEvent) {
    e.stopPropagation(); // Ngừng sự kiện lan truyền để không tắt sidebar
    setItem(!isItemOpen);
  }

  return (
    <Link
      ref={animationParent}
      onClick={(e) => {
        toggleItem(e);
        // Khi click vào item, đóng sidebar nếu có closeSideMenu
        if (d.link && d.closeSideMenu) {
          d.closeSideMenu();
        }
      }}
      href={d.link ?? '#'}
      className="relative px-2 py-3 transition-all"
    >
      <p className="flex cursor-pointer items-center gap-2 text-white hover:text-yellow-500">
        <span>{d.label}</span> {/* Use a default string */}
        {d.children && (
          <Arrows.ChevronDown
            className={`text-xs transition-all ${isItemOpen && 'rotate-180'}`}
          />
        )}
      </p>
      {isItemOpen && d.children && (
        <p className="w-auto flex-col gap-1 rounded-md text-primary-500 bg-white py-3 transition-all flex">
          {d.children.map((ch, i) => (
            <Link
              key={i}
              href={ch.link ?? '#'}
              className="flex cursor-pointer items-center py-1 pr-8 text-black hover:text-black"
              onClick={() => {
                // Đóng sidebar khi click vào item con
                if (d.closeSideMenu) d.closeSideMenu();
              }}
            >
              <span className="whitespace-nowrap pl-3">{ch.label}</span>
            </Link>
          ))}
        </p>
      )}
    </Link>
  );
}

export function MobileNavItem({
  model,
  closeSideMenu,
  href,
}: {
  model: string;
  closeSideMenu: any;
  href: string;
}) {
  const [currentPage] = useState(1);
  const filters = {
    type: model,
  };
  const { categories, isLoading, isError } = CategoryList(
    currentPage,
    filters,
    0
  );

  // Kiểm tra trạng thái đang tải dữ liệu
  if (isLoading) return <div>Loading...</div>;

  // Kiểm tra trạng thái lỗi khi tải dữ liệu
  if (isError) return <div>Error loading categories</div>;

  return (
    <p className="w-auto flex-col gap-1 rounded-md text-primary-500 bg-white py-3 transition-all flex">
      {categories?.map((category: CategoryResponse) => (
        <Link
          key={category.id}
          href={`/${href}/category/${category.slug}`}
          className="flex cursor-pointer items-center py-1  pr-6 text-black hover:text-black"
          onClick={closeSideMenu}
        >
          <span className="whitespace-nowrap pl-3">{category.title}</span>
        </Link>
      ))}
    </p>
  );
}

export function BacAiNavItem({ closeSideMenu }: { closeSideMenu: any }) {
  return (
    <div className="flex flex-col gap-2 py-3 px-4 bg-white rounded-md shadow-md transition-all">
      <Link
        href="/projects"
        className="flex cursor-pointer items-center py-2 pr-6 text-black hover:text-primary-500 transition-all"
        onClick={closeSideMenu}
      >
        <span className="whitespace-nowrap pl-3">Dự Án</span>
      </Link>
      <Link
        href="/donation"
        className="flex cursor-pointer items-center py-2 pr-6 text-black hover:text-albert-warning transition-all"
        onClick={closeSideMenu}
      >
        <span className="whitespace-nowrap pl-3">Quyên Góp</span>
      </Link>
    </div>
  );
}

export function MultimediaNavItem({ closeSideMenu }: { closeSideMenu: any }) {
  return (
    <div className="flex flex-col gap-2 py-3 px-4 bg-white rounded-md shadow-md transition-all">
      <Link
        href="/thu_vien/thu_vien_anh"
        className="flex cursor-pointer items-center py-1 pr-8 text-black hover:text-primary-50"
        onClick={closeSideMenu}
      >
        {/* Danh mục sẽ chỉ hiển thị trong một dòng và dài ra khi cần */}
        <span className="whitespace-nowrap ">Ảnh</span>
      </Link>
      <Link
        href="/thu_vien/thu_vien_video"
        className="flex cursor-pointer items-center py-1 pr-8 text-black hover:text-primary-50"
        onClick={closeSideMenu}
      >
        {/* Danh mục sẽ chỉ hiển thị trong một dòng và dài ra khi cần */}
        <span className="whitespace-nowrap ">Video</span>
      </Link>
      <Link
        href="https://www.flickr.com/photos/fms_champagnat/collections?fbclid=IwY2xjawH2k6pleHRuA2FlbQIxMAABHUBVmKmWgdT2ThL06grdrqdcXrGE09hhmtlNwYf-LMN-kJ2R5ldeuIy4BA_aem_79VkDt8YUcOYRURmIO3OMQ"
        className="flex cursor-pointer items-center py-1 pr-8 text-black hover:text-primary-50"
        target="_blank"
        rel="noopener noreferrer"
        onClick={closeSideMenu}
      >
        {/* Danh mục sẽ chỉ hiển thị trong một dòng và dài ra khi cần */}
        <span className="whitespace-nowrap ">Thư Viện Ảnh</span>
      </Link>
    </div>
  );
}
