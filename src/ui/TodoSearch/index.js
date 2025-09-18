import React from "react";
import "./TodoSearch.css";
import { useSearchParams } from "react-router-dom";

function TodoSearch({ searchValue, setSearchValue, loading }) {
  const [searchParams, setSearchParams] = useSearchParams();

  React.useEffect(() => {
    const searchText = searchParams.get("search") || null;
    if (searchText && searchText !== searchValue) {
      console.log("qert", searchText);
      setSearchValue(searchText);
    }
  }, [loading, searchParams]);

  React.useEffect(() => {
    const searchText = searchParams.get("search") || null;
    if (searchText !== searchValue) {
      setSearchParams({ search: searchValue });
    }
  }, [searchValue]);

  return (
    <input
      placeholder="Search..."
      className="TodoSearch"
      value={searchValue}
      disabled={loading}
      onChange={(event) => {
        setSearchValue(event.target.value);
      }}
    />
  );
}

export { TodoSearch };
