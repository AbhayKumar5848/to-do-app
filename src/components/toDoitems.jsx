import css from "./toDoitems.module.css";
import TodoItem from "./Todoitem";
import { TodoValues } from "../store/context";
import { useContext } from "react";

function ToDoItems() {
  const { todoCurr } = useContext(TodoValues);
  return (
    <>
      <div className={css.itemsContainer}>
        {todoCurr.map((item) => (
          <TodoItem
            key={item.name}
            toDoName={item.name}
            toDoDate={item.dueDate}
          ></TodoItem>
        ))}
      </div>
    </>
  );
}

export default ToDoItems;
