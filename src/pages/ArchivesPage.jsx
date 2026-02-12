import React from "react";
import SearchBar from "../components/SearchBar";
import NoteList from "../components/NoteList";
import { useContext } from "react";
import LocaleContext from "../context/LocaleContext";

function ArchivesPage({ notes, searchKeyword, onSearch }) {
    const { locale } = useContext(LocaleContext);

    return (
            <section className="archives-page">
                <h2>{locale === 'id' ? 'Catatan Arsip' : 'Archived Notes'}</h2>
                    <SearchBar 
                        searchKeyword={searchKeyword}
                        onSearch={onSearch} />
                    <NoteList 
                        notes={notes} />
            </section>
    )
}

export default ArchivesPage;