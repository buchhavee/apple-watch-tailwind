/** https://react-icons.github.io/react-icons/ **/

import Logo from "./Logo";
import MenuBar from "./MenuBar";
import NavActions from "./NavActions";

const Navbar = () => {
  return (
    <nav className="mx-auto flex w-full max-w-[1340px] items-center justify-between px-10 py-5">
      <Logo />
      <MenuBar />
      <NavActions />
    </nav>
  );
};

export default Navbar;
