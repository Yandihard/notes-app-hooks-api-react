import { MdAdd } from "react-icons/md";
import { Link } from "react-router-dom";

const AddNoteButton = () => {
    return (
        <div className="homepage__action">
            <Link to="/notes/new" className="action" title="Tambah">
                <MdAdd />
            </Link>
        </div>
    )
};

export default AddNoteButton;