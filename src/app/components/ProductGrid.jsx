import ProductThumbnail from "./ProductThumbnail";

const ProductGrid = ({ selectedColor, setSelectedColor }) => {
  return (
    <div className="flex items-end gap-[30px]">
      <ProductThumbnail
        colorName="navy"
        imagePath="/navy.png"
        isSelected={selectedColor === "navy"}
        onClick={() => setSelectedColor("navy")}
      />
      <ProductThumbnail
        colorName="mint"
        imagePath="/mint.png"
        isSelected={selectedColor === "mint"}
        onClick={() => setSelectedColor("mint")}
      />
      <ProductThumbnail
        colorName="ocean"
        imagePath="/ocean.png"
        isSelected={selectedColor === "ocean"}
        onClick={() => setSelectedColor("ocean")}
      />
    </div>
  );
};

export default ProductGrid;
