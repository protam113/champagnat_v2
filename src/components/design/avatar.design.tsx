import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '../ui';

interface UserAvatarProps {
  url: string;
  username?: string;
}

export const UserAvatar = ({ url, username }: UserAvatarProps) => {
  const avatar = (
    <Avatar className="h-8 w-8">
      <AvatarImage src={url} alt={username || 'User avatar'} />
      <AvatarFallback>
        <img src="/logo_default.png" alt="User avatar" className="h-full w-full object-cover" />
      </AvatarFallback>
    </Avatar>
  );

  if (!username) return avatar;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{avatar}</TooltipTrigger>
      <TooltipContent side="bottom" className="bg-white">
        {username}
      </TooltipContent>
    </Tooltip>
  );
};
