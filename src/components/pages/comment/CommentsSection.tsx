'use client';

import { CommentList } from '@/src/libs/response/commentLib';
import { CommentResponse } from '@/src/types/responses/comment/data.response';
import { formatSmartDate } from '@/src/utils';
import { useState } from 'react';
import { FaCommentDots } from 'react-icons/fa';
import { UserAvatar } from '../../design/avatar.design';
import PaginationCustom from '../../design/pagination.design';
import { LoadingSpin } from '../../loading';
import ReplyComment from './ReplyCommen';
import ReplyCommentSection from './ReplyCommentSection';

const BlogCommentsSection = ({ postId }: { postId: string }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [refreshKey] = useState(0);
  const [replyVisible, setReplyVisible] = useState<Record<string, boolean>>({});
  const filter = { post_id: postId, limit: pageSize };

  const { comments, isLoading, isError, pagination } = CommentList(
    currentPage,
    filter,
    refreshKey
  );

  const totalPages = Math.ceil(pagination.total / pageSize);

  const toggleReply = (commentId: string) => {
    setReplyVisible((prev) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  const renderComment = () => {
    if (isError) {
      return (
        <p className="text-red-500">Đã có lỗi xảy ra khi tải bình luận.</p>
      );
    }

    if (comments.length === 0 && isLoading) {
      return <LoadingSpin className="text-main" />;
    }

    if (comments.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center text-center mt-4 space-y-2">
          <FaCommentDots className="text-5xl text-gray-400" />
          <p className="text-gray-500 text-lg font-semibold">
            Chưa có nội dung, hãy là người bình luận đầu tiên!
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {comments.map((comment: CommentResponse) =>
          comment ? (
            <div key={comment.id}>
              <div className="flex items-center mb-3">
                <UserAvatar url={'/logo_c.svg'} username="avatar" />
                <div className="flex">
                  <p className="ml-2 text-14 font-semibold text-gray-800">
                    {comment.created_by
                      ? `${comment.created_by.first_name} ${comment.created_by.last_name}`
                      : comment.guest_name || 'Khách'}
                  </p>
                  <p className="ml-2 text-14 text-gray-500">
                    {formatSmartDate(comment.created_at)}
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-800">{comment.content}</p>
              <button
                className="text-blue-500 text-sm mt-2"
                onClick={() => toggleReply(comment.id)}
              >
                {replyVisible[comment.id] ? 'Ẩn trả lời' : 'Trả lời'}
              </button>
              {replyVisible[comment.id] && (
                <div className="mt-2">
                  <ReplyCommentSection
                    postId={postId}
                    parentId={String(comment.id)}
                  />
                  <ReplyComment postId={postId} parent={String(comment.id)} />
                </div>
              )}
              <hr className="my-2 border-gray-300" />
            </div>
          ) : null
        )}
      </div>
    );
  };
  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };
  return (
    <div className="comments-section">
      {renderComment()}
      {/* Load More Button */}
      <PaginationCustom
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default BlogCommentsSection;
