import Heading from '../design/heading.design';

export const PageIntroCard = ({
  title,
  content,
}: {
  title: string;
  content: string;
}) => {
  return (
    <div className="mb-10 text-center">
      <Heading name={title} />
      <p className="mt-2 text-gray-600">{content}</p>
    </div>
  );
};
