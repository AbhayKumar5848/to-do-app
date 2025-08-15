import { useContext } from "react";
import { TodoValues } from "../store/context";
function TodoItem({ toDoName, toDoDate }) {
  const { onDeleteButton } = useContext(TodoValues);

  const handleDeleteButton = () => {
    onDeleteButton(toDoName);
  };
  return (
    <div className="container">
      <div className="row kg-row">
        <div className="col-6">{toDoName}</div>
        <div className="col-4">{toDoDate}</div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-danger kg-button"
            onClick={handleDeleteButton}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;
