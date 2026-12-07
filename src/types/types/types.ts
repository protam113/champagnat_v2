import { ReactNode } from 'react';

export type NavItem = {
  label: string | undefined; // Allow undefined
  link?: string;
  children?: NavItem[];
  iconImage?: string;
};

export interface SocialIconProps {
  href: string;
  IconComponent: React.ComponentType<{ size: number; color: string }>;
  title: string;
}

export interface DefaultLayoutProps {
  children: ReactNode;
}

export interface PushButtonProps {
  href: string; // Đường dẫn để chuyển hướng
  label: string;
}

export interface LayoutProps {
  children: ReactNode;
}

export interface WelcomeBannerProps {
  message?: string;
}

export interface RefreshButtonProps {
  onClick: () => void;
  className?: string;
}

export interface AuthPushButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  label?: string;
  className?: string;
}

export interface RichTextEditorProps {
  className?: string;
  initialContent?: string;
  onContentChange?: (html: string, text: string) => void;
  onChange?: (content: { html: string; text: string; json: any }) => void;
}

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  question: string;
  description: string;
  onConfirm: () => void;
}
