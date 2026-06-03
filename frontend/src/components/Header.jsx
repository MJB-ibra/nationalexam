function Header({ title }) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold text-gray-800">
        {title}
      </h1>

      <hr className="mt-2" />
    </div>
  );
}

export default Header;