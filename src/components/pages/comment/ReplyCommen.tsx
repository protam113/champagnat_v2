'use client';

import { useCreateComment } from '@/src/hooks';
import { useAuthStore } from '@/src/store';
import { ChangeEvent, KeyboardEvent, useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import { Input, Textarea } from '../../ui';

const ReplyComment = ({
  postId,
  parent,
}: {
  postId: string;
  parent: string;
}) => {
  const { mutate } = useCreateComment();
  const { userInfo } = useAuthStore();
  const [commentText, setCommentText] = useState<string>('');
  const [guestName, setGuestName] = useState<string>('');
  const [guestEmail, setGuestEmail] = useState<string>('');

  const handleCommentChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setCommentText(event.target.value);
  };

  const handleGuestNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setGuestName(event.target.value);
  };

  const handleGuestEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setGuestEmail(event.target.value);
  };

  const handleSubmit = async () => {
    if (!userInfo && (!guestName || !guestEmail)) {
      return alert('Vui lòng nhập tên và email trước khi gửi bình luận.');
    }

    const commentData: any = {
      content: commentText,
      post_id: postId,
      parent_id: parent,
    };

    // Only include guest fields if user is not logged in
    if (!userInfo) {
      commentData.guest_name = guestName;
      commentData.guest_email = guestEmail;
    }

    mutate(commentData);

    setCommentText('');
    if (!userInfo) {
      setGuestName('');
      setGuestEmail('');
    }
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault(); // Prevents adding a new line
      handleSubmit(); // Submit the comment
    }
  };

  return (
    <div className="flex flex-col p-3 bg-white-blue1 rounded-lg space-y-4">
      {!userInfo && (
        <div className="flex flex-col space-y-2">
          <Input
            value={guestName}
            onChange={handleGuestNameChange}
            placeholder="Tên của bạn"
            className="rounded-md border text-black border-zinc-500 bg-white focus:outline-none focus:ring-2 focus:ring-gray-500"
          />
          <Input
            type="email"
            value={guestEmail}
            onChange={handleGuestEmailChange}
            placeholder="Email của bạn"
            className="rounded-md border text-black border-zinc-500 bg-white focus:outline-none focus:ring-2 focus:ring-gray-500"
          />
        </div>
      )}

      <div className="flex items-center space-x-4">
        <Textarea
          value={commentText}
          rows={6}
          onChange={handleCommentChange}
          onKeyDown={handleKeyDown}
          placeholder="Viết bình luận..."
          className="grow rounded-md border-b text-black border-zinc-500 bg-white focus:outline-none focus:ring-2 focus:ring-gray-500"
        />
        <button
          onClick={handleSubmit}
          className="w-10 h-10 flex items-center justify-center text-black"
        >
          <FaPaperPlane className="text-black hover:text-blue-500 transition-all" />
        </button>
      </div>
    </div>
  );
};

export default ReplyComment;
