import { FaSearch, FaShoppingCart } from "react-icons/fa";

const NavActions = () => {
  return (
    <div className="flex items-center gap-5">
      <FaSearch
        size={24}
        className="cursor-pointer text-white transition-opacity hover:opacity-80"
      />
      <div className="h-6 w-0.5 bg-white opacity-50"></div>
      <FaShoppingCart
        size={24}
        className="cursor-pointer text-white transition-opacity hover:opacity-80"
      />
    </div>
  );
};

export default NavActions;
