import Image from "next/image";

const ProductThumbnail = ({ colorName, imagePath, isSelected, onClick }) => {
  const getBackgroundColorWithOpacity = () => {
    switch (colorName) {
      case "navy":
        return "bg-[rgba(67,69,88,0.6)]";
      case "mint":
        return "bg-[rgba(106,221,204,0.6)]";
      case "ocean":
        return "bg-[rgba(249,205,196,0.6)]";
      default:
        return "bg-gray-300/60";
    }
  };

  return (
    <button
      className="relative h-[90px] w-[131px] cursor-pointer border-none bg-transparent p-0 transition-transform duration-300 hover:scale-105"
      onClick={onClick}
    >
      <div
        className={`absolute bottom-0 left-0 h-[70px] w-[131px] rounded-[10px] ${getBackgroundColorWithOpacity()} shadow-lg`}
      ></div>

      <div className="pointer-events-none absolute top-0 left-1/2 h-[90px] w-[92px] -translate-x-1/2 transform">
        <Image
          src={imagePath}
          alt={`${colorName} Apple Watch`}
          width={92}
          height={90}
          className="h-full w-full object-contain"
        />
      </div>
    </button>
  );
};

export default ProductThumbnail;
