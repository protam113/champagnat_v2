export default function AuthHeading({
  name,
  desc,
}: {
  name: string;
  desc: string;
}) {
  return (
    <div className="w-full mt-6 mb-6">
      <div className="relative border-b border-b-gray-300 after:absolute after:left-0 after:bottom-0 after:w-[80px] after:h-[2px] after:bg-primary-700 pb-2">
        <h1 className="text-2xl font-bold capitalize">{name}</h1>
        <p className="text-base text-gray-900 mt-1">{desc}</p>
      </div>
    </div>
  );
}
