import { useState } from 'react'
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ItemList from './components/ItemList';
import itemsData from  "./data"
import './App.css'


function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(itemsData.map(item => item.category))];

  const filteredItems = itemsData.filter(item => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ padding: "20px", width: "400px",  margin: "auto" }}>
      <h2>Item Search & Filter</h2>

      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
      />

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <p><strong>{filteredItems.length}</strong> items found</p>

      <ItemList items={filteredItems} />
    </div>
  );
}

export default App;