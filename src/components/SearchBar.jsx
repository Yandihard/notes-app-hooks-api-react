import { useContext } from "react";
import LocaleContext from "../context/LocaleContext";

function SearchBar({ searchKeyword, onSearch }) {
    const { locale } = useContext(LocaleContext);

 return (
    <>
        <section className="search-bar">
            <input 
                type="text"
                placeholder={locale === 'id' ? 'Cari berdasarkan judul ...' : 'Search by title ...'} 
                value={searchKeyword}
                onChange={(e) => onSearch(e.target.value)}
            />
        </section>
    </>
 )
}

export default SearchBar;