import { Icons, SocicalIcons } from '@/src/assets/icons';
import { useAuthStore } from '@/src/store';
import { FaUserShield } from 'react-icons/fa';
import { UserAvatar } from '../design/avatar.design';
import { Card, CardHeader } from '../ui';

export const ProfileCard = () => {
  const { userInfo } = useAuthStore() || {};

  if (!userInfo) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex justify-center items-center">
      <Card className="w-full p-6 rounded-lg shadow-md border border-gray-200 bg-white">
        <CardHeader className="items-center justify-center border-b border-b-gray-200">
          <span className="relative lg:flex-row text-3xl font-bold text-primary-900 pb-2">
            {userInfo.username}
            <span className="absolute left-0 -bottom-1.5 w-full h-1 bg-albert-warning transition-all duration-300" />
          </span>
        </CardHeader>
        <div className="flex flex-col items-center">
          <UserAvatar url={userInfo?.avatar?.url || '/logo_c.svg'} />

          {/* User Info */}
          <div className="w-full text-center">
            <p className="flex items-center justify-center gap-2 text-gray-600">
              <SocicalIcons.MdOutlineMail /> {userInfo.email || 'Chưa có email'}
            </p>
            <p className="flex items-center justify-center gap-2 text-gray-600 mt-2">
              <Icons.Phone /> {userInfo.phone_number || 'Chưa có số điện thoại'}
            </p>
            <p className="flex items-center justify-center gap-2 text-gray-600 mt-2">
              <FaUserShield /> {userInfo.role || 'Chưa có vai trò'}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
