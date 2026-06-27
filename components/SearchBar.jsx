import { useRef } from "react";

const SearchBar = ({ setSearch }) => {
  const searchRef = useRef();

  const handleSearch = () => {
    setSearch(searchRef.current.value);
  };

  return (
    <div
      style={{
        background: "white",
        padding: "15px",
        borderRadius: "10px",
      }}
    >
      <input
        ref={searchRef}
        type="text"
        placeholder="Search Customer"
      />

      <button
        onClick={handleSearch}
        style={{
          marginLeft: "10px",
          background: "#d4a373",
          color: "white",
          border: "none",
          padding: "8px 15px",
        }}
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;