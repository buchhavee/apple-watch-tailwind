import Product from "./Product";
import ProductColorway from "./ProductColorway";
import ProductGrid from "./ProductGrid";

const ProductHero = ({ selectedColor, imagePath, setSelectedColor }) => {
  return (
    <>
      <div className="absolute top-[271px] left-[62px]">
        <h1 className="text-[64px] leading-[86px] font-bold tracking-[1.28px] text-white">
          The Perfect Moment
        </h1>
        <h2 className="text-[64px] leading-[86px] font-normal tracking-[1.28px] text-white">
          Between Past And
        </h2>
        <h3 className="text-[64px] leading-[86px] font-normal tracking-[1.28px] text-white">
          Future.
        </h3>
      </div>

      <div className="absolute top-[177px] left-[767px]">
        <Product colorway={imagePath} />
      </div>

      <div className="absolute top-[680px] right-[100px]">
        <ProductGrid
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
        />
      </div>

      <div className="absolute top-[347px] left-[1243px]">
        <ProductColorway selectedColor={selectedColor} />
      </div>
    </>
  );
};

export default ProductHero;
