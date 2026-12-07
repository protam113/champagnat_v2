'use client';

import { Grid2x2, LayoutGrid } from 'lucide-react';
import React from 'react';

import {
  Button,
  type ButtonProps,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/src/components/ui';
import { cn } from '@/src/utils';
import { useToolbar } from './toolbar-provider';

const ImageGalleryToolbar = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, onClick, children, ...props }, ref) => {
    const { editor } = useToolbar();

    return (
      <DropdownMenu>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className={cn(
                  'h-8 w-8 p-0 sm:h-9 sm:w-9',
                  editor?.isActive('image-gallery') && 'bg-accent',
                  className
                )}
                ref={ref}
                {...props}
              >
                {children ?? <LayoutGrid className="h-4 w-4" />}
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent>
            <span>Image Gallery</span>
          </TooltipContent>
        </Tooltip>

        <DropdownMenuContent align="start" className="bg-white">
          <DropdownMenuItem
            onClick={(e) => {
              editor?.chain().focus().insertImageGallery('2x1').run();
              onClick?.(e as any);
            }}
          >
            <Grid2x2 className="mr-2 h-4 w-4" />
            2x1 (2 images)
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={(e) => {
              editor?.chain().focus().insertImageGallery('2x2').run();
              onClick?.(e as any);
            }}
          >
            <LayoutGrid className="mr-2 h-4 w-4" />
            2x2 (4 images)
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
);

ImageGalleryToolbar.displayName = 'ImageGalleryToolbar';

export { ImageGalleryToolbar };
