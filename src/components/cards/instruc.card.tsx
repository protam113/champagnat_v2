export const InstrucCard = () => {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
      <div className="relative border-b mb-6 border-b-gray-300 after:absolute after:left-0 after:bottom-0 after:w-[80px] after:h-[2px] after:bg-primary-700 ">
        <h3 className="text-md lg:text-xl md:text:lg text-main font-semibold  mb-4">
          Hướng Dẫn
        </h3>
      </div>

      <ul className="text-sm text-gray-600 space-y-3 list-disc list-inside">
        <li>
          <span className="font-bold text-main ">Tiêu Đề:</span> Viết tiêu đề
          ngắn gọn, súc tích và thu hút người đọc
        </li>
        <li>
          <span className="font-bold text-main">Mô Tả Ngắn:</span> Tóm tắt nội
          dung chính của bài viết trong vài câu
        </li>
        <li>
          <span className="font-bold text-main">Danh Mục:</span> Chọn danh mục
          phù hợp để phân loại bài viết
        </li>
        <li>
          <span className="font-bold text-main">Nội Dung:</span> Viết nội dung
          chi tiết, rõ ràng và dễ hiểu
        </li>
        <li>
          <span className="font-bold text-main">Ảnh Banner:</span> Chọn ảnh có
          kích thước phù hợp và chất lượng cao để làm ảnh thumbnail
        </li>
      </ul>
    </div>
  );
};
