const MenuBar = () => {
  return (
    <nav className="flex items-center gap-10">
      <a
        href="#"
        className="rounded-full px-5 py-2 text-lg font-medium text-white transition-all duration-300 hover:opacity-80"
      >
        Mac
      </a>

      <a
        href="#"
        className="rounded-full px-5 py-2 text-lg font-medium text-white transition-all duration-300 hover:opacity-80"
      >
        iPhone
      </a>

      <a
        href="#"
        className="rounded-full px-5 py-2 text-lg font-medium text-white transition-all duration-300 hover:opacity-80"
      >
        iPad
      </a>

      <a className="rounded-full bg-white p-10 text-lg font-semibold text-[#b6ccda] shadow-lg">
        iWatch
      </a>

      <a
        href="#"
        className="rounded-full px-5 py-2 text-lg font-medium text-white transition-all duration-300 hover:opacity-80"
      >
        Support
      </a>
    </nav>
  );
};

export default MenuBar;
