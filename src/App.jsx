import { useEffect, useState, useContext } from "react";
import { Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Homepage from "./pages/Homepage";
import ArchivesPage from "./pages/ArchivesPage";
import NoteDetailPage from "./pages/NoteDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import AddNotePage from "./pages/AddNotePage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import { useNavigate, useLocation } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import {
  putAccessToken,
  getUserLogged,
  getActiveNotes,
  getArchivedNotes,
  getAccessToken,
  addNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
} from "./utils/network-data";
import LocaleContext from "./context/LocaleContext";

const App = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const keywordFromUrl = searchParams.get("keyword") || "";
  const [notes, setNotes] = useState({ active: [], archived: [] });
  const [searchKeyword, setSearchKeyword] = useState(keywordFromUrl);
  const [authedUser, setAuthedUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const { locale } = useContext(LocaleContext);

  // Sinkronisasi keyword state dengan URL (?keyword=...)
  useEffect(() => {
    setSearchKeyword(keywordFromUrl);
  }, [keywordFromUrl]);

  // Reset search saat pindah halaman (seperti componentDidUpdate dulu)
  useEffect(() => {
    setSearchKeyword("");
  }, [location.pathname]);

  function changeSearchParams(keyword) {
    setSearchParams(keyword ? { keyword } : {});
  }

  function onKeywordChangeHandler(keyword) {
    setSearchKeyword(keyword);
    changeSearchParams(keyword);
  }

  async function fetchUser() {
    const token = getAccessToken();
    if (!token) {
      setInitializing(false);
      return;
    }

    const { data, error } = await getUserLogged();
    if (!error) setAuthedUser(data);

    setInitializing(false);
    console.log("Data user:", data);
    console.log("Error user:", error);
  }

  useEffect(() => {
    fetchUser();
  }, []);

  async function onLoginHandler({ accessToken }) {
    putAccessToken(accessToken);
    await fetchUser();
  }

  const onLogoutHandler = () => {
    localStorage.removeItem("accessToken");
    setAuthedUser(null);
    navigate("/");
  };

  async function fetchNotes() {
    const [activeRes, archivedRes] = await Promise.all([
      getActiveNotes(),
      getArchivedNotes(),
    ]);

    if (!activeRes.error && !archivedRes.error) {
      setNotes({
        active: activeRes.data,
        archived: archivedRes.data,
      });
    }
  }

  useEffect(() => {
    if (authedUser) {
      fetchNotes();
    }
  }, [authedUser]);

  async function addNoteHandler({ title, body }) {
    const { error } = await addNote({ title, body });
    if (!error) {
      await fetchNotes();
      navigate("/");
    }
  }

  async function onDeleteHandler(id) {
    await deleteNote(id);
    await fetchNotes();
    navigate("/");
  }

  async function onArchiveHandler(id) {
    await archiveNote(id);
    await fetchNotes();
    navigate("/");
  }

  async function onUnarchiveHandler(id) {
    await unarchiveNote(id);
    await fetchNotes();
    navigate("/");
  }

  const activeNotes = notes.active
    .filter((note) =>
      note.title.toLowerCase().includes(searchKeyword.toLowerCase()),
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const archivedNotes = notes.archived
    .filter((note) =>
      note.title.toLowerCase().includes(searchKeyword.toLowerCase()),
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (initializing) {
    return <p>{locale === 'id' ? 'Sedang memuat data...' : 'Loading data...'}</p>;
  }

  document.title = authedUser
    ? `${locale === 'id' ? 'Catatan ' : ''}${authedUser.name}${locale === 'id' ? '' : "'s Notes"}`
    : locale === 'id'
    ? 'Aplikasi Catatan'
    : 'Notes App';

  if (authedUser === null) {
    return (
      <div className="app-container">
            <Navigation
              isLoggedIn={!!authedUser}
              onLogout={onLogoutHandler}
              name={authedUser?.name || "User"}
            />
          <main>
            <Routes>
              <Route path="/*" element={<LoginPage onLogin={onLoginHandler} />} />
              <Route path="/register" element={<RegisterPage />} />
            </Routes>
          </main>
      </div>
    );
  }

  return (
    <div className="app-container">
        <Navigation
          isLoggedIn={!!authedUser}
          onLogout={onLogoutHandler}
          name={authedUser?.name || "User"}
        />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Homepage
                notes={activeNotes}
                searchKeyword={searchKeyword}
                onSearch={onKeywordChangeHandler}
              />
            }
          />
          <Route
            path="/archives"
            element={
              <ArchivesPage
                notes={archivedNotes}
                searchKeyword={searchKeyword}
                onSearch={onKeywordChangeHandler}
              />
            }
          />
          <Route
            path="/notes/:id"
            element={
              <NoteDetailPage
                onDelete={onDeleteHandler}
                onArchive={onArchiveHandler}
                onUnarchive={onUnarchiveHandler}
              />
            }
          />
          <Route
            path="/notes/new"
            element={<AddNotePage addNote={addNoteHandler} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
