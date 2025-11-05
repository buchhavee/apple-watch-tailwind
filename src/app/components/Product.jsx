import Image from "next/image";

const Product = ({ colorway = "/navy.png" }) => {
  return (
    <div className="h-[486px] w-[486px]">
      <Image
        src={colorway}
        alt="Apple Watch"
        width={486}
        height={486}
        className="h-full w-full object-contain"
      />
    </div>
  );
};

export default Product;
