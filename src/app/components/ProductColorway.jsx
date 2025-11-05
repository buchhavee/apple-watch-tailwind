const ProductColorway = ({ selectedColor }) => {
  const colors = [
    { name: "navy", color: "#1e3a5f" },
    { name: "mint", color: "#a0d6b4" },
    { name: "ocean", color: "#4aa3df" },
  ];

  return (
    <div className="flex h-[118px] w-[30px] flex-col items-center justify-between">
      {colors.map((colorItem, index) => (
        <div key={colorItem.name} className="flex flex-col items-center">
          <div
            className={`cursor-pointer rounded-full border-2 border-white transition-all duration-300 ${
              selectedColor === colorItem.name
                ? "h-5 w-5 border-[3px] shadow-lg"
                : "h-4 w-4 hover:h-5 hover:w-5"
            }`}
            style={{ backgroundColor: colorItem.color }}
          />

          {index < colors.length - 1 && (
            <div
              className="mt-2 mb-2 h-[30px] w-0.5"
              style={{
                background:
                  "repeating-linear-gradient(to bottom, white 0px, white 2px, transparent 2px, transparent 5px)",
              }}
            ></div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ProductColorway;
