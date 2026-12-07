import { ComponentsIcons } from '@/src/assets/icons';
import { ROUTES } from './routes';

export const adminData = {
  navMain: [
    {
      title: 'Dashboard',
      url: ROUTES.DASHBOARD,
      icon: ComponentsIcons.LayoutDashboard,
    },
  ],
  navAuth: [
    {
      title: 'Hàng Đợi',
      url: '/portal/queue',
      icon: ComponentsIcons.ClipboardList,
    },
  ],
  navUser: [
    {
      title: 'Người Dùng',
      url: '/portal/test',
      icon: ComponentsIcons.Users,
      items: [
        {
          title: 'Người Dùng',
          url: '/portal/user',
        },
        {
          title: 'Duyệt',
          url: '/portal/user/inactive',
        },
        {
          title: 'Lịch Sử Đăng Nhập',
          url: '/portal/user/history',
        },
      ],
    },
  ],
  navDocument: [
    {
      title: 'Tư Liệu',
      url: '/portal/test',
      icon: ComponentsIcons.BookOpen,
      items: [
        {
          title: 'Bài Viết',
          url: '/portal/document',
        },
        {
          title: 'Danh mục',
          url: '/portal/document/category',
        },
      ],
    },
  ],
  navMission: [
    {
      title: 'Sứ Vụ',
      url: '/portal/test',
      icon: ComponentsIcons.Shield,
      items: [
        {
          title: 'Bài Viết',
          url: '/portal/mission',
        },
        {
          title: 'Danh mục',
          url: '/portal/mission/category',
        },
      ],
    },
  ],
  navMessage: [
    {
      title: 'Đấng sáng lập',
      url: '/portal/test',
      icon: ComponentsIcons.Contact,
      items: [
        {
          title: 'Cuộc đời đấng sáng lập',
          url: '/portal/fouder',
        },
        {
          title: 'Thư đấng sáng lập',
          url: '/portal/fouder/message',
        },
      ],
    },
  ],
  navMonastery: [
    {
      title: 'Hội Dòng',
      url: '/portal/test',
      icon: ComponentsIcons.Building2,
      items: [
        {
          title: 'Lịch sử',
          url: '/portal/monastery',
        },
        {
          title: 'Đào Tạo',
          url: '/portal/monastery/training-stages',
        },
        {
          title: 'Đặc sủng linh đạo',
          url: '/portal/monastery/development',
        },
        {
          title: 'Ơn Gọi',
          url: '/portal/monastery/vocation',
        },
      ],
    },
  ],
  navGallery: [
    {
      title: 'Liên Hệ',
      url: '/portal/contact',
      icon: ComponentsIcons.ClipboardList,
    },
    {
      title: 'Thư Viện',
      url: '/portal/gallery',
      icon: ComponentsIcons.ClipboardList,
    },
  ],
  navHistory: [
    {
      title: 'Danh Mục',
      url: '/portal/category',
      icon: ComponentsIcons.List,
    },
    {
      title: 'Lịch Công Giáo',
      url: '/portal/calendar',
      icon: ComponentsIcons.Activity,
    },
    {
      title: 'Cộng Đoàn',
      url: '/portal/community',
      icon: ComponentsIcons.GroupIcon,
    },
  ],

  navCharity: [
    {
      title: 'Bác Ái & Xã Hội',
      url: '/portal/test',
      icon: ComponentsIcons.Sparkles,
      items: [
        {
          title: 'Sự kiện',
          url: '/portal/event',
        },
        {
          title: 'quyên góp',
          url: '/portal/donation',
        },
      ],
    },
  ],
  navBlog: [
    {
      title: 'Giáo hội',
      url: '/portal/test',
      icon: ComponentsIcons.BookOpenText,
      items: [
        {
          title: 'Bài Viết',
          url: '/portal/blog',
        },
        {
          title: 'Danh Mục',
          url: '/portal/blog/category',
        },
      ],
    },
  ],
  navNews: [
    {
      title: 'Tin Tức',
      url: '/portal/test',
      icon: ComponentsIcons.Newspaper,
      items: [
        {
          title: 'Bài Viết',
          url: '/portal/news',
        },
        {
          title: 'Danh mục',
          url: '/portal/news/category',
        },
      ],
    },
  ],
};

export const NavItems = () => {
  return [
    {
      id: 1,
      label: 'Giới Thiệu',
      children: [
        {
          id: 3,
          label: 'Đặc Sủng - Linh Đạo',
          link: '/about/dac-sung',
        },
        {
          id: 2,
          label: 'Lược sử Hội Dòng',
          link: '/about',
        },
      ],
    },
    {
      key: 4,
      label: 'Ơn gọi',
      children: [
        {
          id: 5,
          label: 'Tìm Hiểu Ơn Gọi',
          link: '/vocation',
        },
        {
          id: 6,
          label: 'Các Giai Đoạn Đào Tạo',
          link: '/vocation/training-stages',
        },
      ],
    },

    {
      key: 7,
      label: 'Đấng Sáng Lập',
      children: [
        {
          id: 8,
          label: 'Cuộc đời Đấng Sáng Lập',
          link: '/fouder',
        },
        {
          id: 9,
          label: 'Thư của Đấng Sáng Lập',
          link: '/fouder/message',
        },
      ],
    },
  ];
};
