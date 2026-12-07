'use client';

import type React from 'react';

import { formatSmartDate } from '@/src/utils/helpers/formatTime.helper';

import { useSelectedCommunityContext } from '@/src/contexts/use-selected-community.context';
import { CommunityResponse } from '@/src/types/responses/commuinity/data.response';
import { PublicCommunityColumns } from '@/src/types/types/community/community.colum';
import { CommunityTableProps } from '@/src/types/types/community/community.prop';
import { statusConfig, truncateHtmlToText, truncateText } from '@/src/utils';
import { useState } from 'react';
import { ImagePreview } from '../design/image-preview.component';
import { NotiPostError, NotiPostNull } from '../loading';
import {
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui';

export const CommunityListTable: React.FC<CommunityTableProps> = ({
  communities,
  isLoading,
  isError,
}) => {
  useState<CommunityResponse | null>(null);
  const { communityId: selectedCommunityIdFromContext, setCommunityId } =
    useSelectedCommunityContext();

  const handleRowClick = (communityId: string) => {
    setCommunityId(
      communityId === selectedCommunityIdFromContext ? null : communityId
    );
  };

  const getStatusStyle = (status: string) => {
    return (
      statusConfig[status] || {
        bg: 'bg-gray-100',
        text: 'text-gray-700',
        label: status,
      }
    );
  };

  return (
    <>
      <div className="border border-gray-300">
        <Table className="rounded-md border-gray-300">
          <TableHeader className="bg-table-header text-gray-700 font-bold rounded-md">
            <TableRow>
              {PublicCommunityColumns.map((col) => (
                <TableHead key={col.key} className={col.className}>
                  {col.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody className="bg-row rounded-md">
            {isError ? (
              <TableRow>
                <TableCell
                  colSpan={PublicCommunityColumns.length + 1}
                  className="text-cente border-gray-300"
                >
                  <NotiPostError />
                </TableCell>
              </TableRow>
            ) : isLoading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Skeleton className="h-4 w-4 rounded-md border-gray-300" />
                  </TableCell>
                  {PublicCommunityColumns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : communities && communities.length > 0 ? (
              communities.map((post: CommunityResponse) => (
                <TableRow
                  key={post.id}
                  onClick={() => handleRowClick(post.id)}
                  className={`cursor-pointer hover:bg-gray-50 ${
                    selectedCommunityIdFromContext === post.id
                      ? 'bg-blue-50'
                      : ''
                  }`}
                >
                  {PublicCommunityColumns.map((col) => {
                    let cellContent: React.ReactNode = '';
                    if (col.key === 'title') {
                      cellContent = post.title ? (
                        <div className="flex flex-col">
                          <p className="font-bold hover:text-secondary hover:underline">
                            {truncateText(post.title, 50)}
                          </p>
                          {post.content && (
                            <span className="text-gray-400">
                              {truncateHtmlToText(post.content, 100)}
                            </span>
                          )}
                        </div>
                      ) : (
                        ''
                      );
                    } else if (col.key === 'image') {
                      cellContent = (
                        <div className="flex items-center gap-3">
                          <ImagePreview
                            src={post.media?.url || '/img/logo_default.png'}
                            alt="Post"
                            width={150}
                            height={150}
                          />
                        </div>
                      );
                    } else if (col.key === 'founded') {
                      cellContent = (
                        <div className="flex items-center gap-3">
                          <span className="font-medium">
                            {formatSmartDate(post.founding_date)}
                          </span>
                        </div>
                      );
                    }

                    return (
                      <TableCell key={col.key} className={col.className}>
                        {cellContent}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={PublicCommunityColumns.length + 1}>
                  <NotiPostNull message="Hiện tại không có bài viết. Vui lòng quay lại sau" />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
};
