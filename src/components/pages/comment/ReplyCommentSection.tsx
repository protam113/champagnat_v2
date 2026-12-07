'use client';

import { CommentList } from '@/src/libs/response/commentLib';
import { CommentResponse } from '@/src/types/responses/comment/data.response';
import { formatSmartDate } from '@/src/utils';
import { useState } from 'react';
import { UserAvatar } from '../../design/avatar.design';
import { LoadingSpin } from '../../loading';

const ReplyCommentSection = ({
  postId,
  parentId,
}: {
  postId: string;
  parentId: string;
}) => {
  const [currentPage] = useState(1);
  const [pageSize] = useState(20);
  const [refreshKey] = useState(0);

  const filter = { post_id: postId, limit: pageSize, parent_id: parentId };

  // Gọi CommentList với các tham số cần thiết
  const { comments, isLoading, isError } = CommentList(
    currentPage,
    filter,
    refreshKey
  );

  if (isError) {
    return <p className="text-red-500">Đã có lỗi xảy ra khi tải bình luận.</p>;
  }

  if (isLoading) {
    return <LoadingSpin className="text-main" />;
  }

  return (
    <div className="space-y-4">
      {comments.map((comment: CommentResponse) =>
        comment && comment.created_by ? (
          <div
            key={comment.id}
            className="ml-10 pl-4 border-l-2 border-gray-300 mt-4"
          >
            <div className="flex items-start mb-2">
              <UserAvatar url={'/logo_c.svg'} username="profile" />
              <div>
                <p className="font-semibold text-sm text-black">
                  {comment.created_by.first_name} {comment.created_by.last_name}
                </p>
                <p className="text-gray-500 text-xs">
                  {formatSmartDate(comment.created_at)}
                </p>
              </div>
            </div>

            <p className="ml-10 text-black">{comment.content}</p>

            <hr className="my-2 border-gray-300" />
          </div>
        ) : null
      )}
    </div>
  );
};

export default ReplyCommentSection;
