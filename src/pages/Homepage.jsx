import SearchBar from "../components/SearchBar";
import NoteList from "../components/NoteList";
import AddNoteButton from "../components/AddNoteButton";
import { useContext } from "react";
import LocaleContext from "../context/LocaleContext";
    
function Homepage({ notes, searchKeyword, onSearch }) {
    const { locale } = useContext(LocaleContext);

    return (
            <section className="homepage">
                <h2>{locale === 'id' ? 'Catatan Aktif' : 'Active Notes'}</h2>
                 <SearchBar 
                    searchKeyword={searchKeyword}
                    onSearch={onSearch} />
                <NoteList 
                    notes={notes}
                />
                <AddNoteButton />
            </section>
    );
}

export default Homepage;
