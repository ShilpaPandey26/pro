function SearchBar({ searchText, setSearchText }) {
  return (
    <input
      type="text"
      placeholder="Search by name..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
      style={{ width: "80%", padding: "10px", marginBottom: "10px" }}
    />
  );
}

export default SearchBar;
