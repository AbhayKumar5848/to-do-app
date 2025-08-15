import { useRef } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { TodoValues } from "../store/context";
import { useContext } from "react";
function AppTodo() {
  const { onButtonClick } = useContext(TodoValues);
  const CurrInput = useRef();
  const CurrDate = useRef();

  const handleAddChange = (event) => {
    event.preventDefault();
    const todoName = CurrInput.current.value;
    const DueDate = CurrDate.current.value;
    CurrInput.current.value = "";
    CurrDate.current.value = "";
    onButtonClick(todoName, DueDate);
    console.log(`input is: ${todoName} and date is: ${DueDate}`);
  };

  return (
    <div className="container ">
      <form className="row kg-row" onSubmit={handleAddChange}>
        <div className="col-6">
          <input type="text" placeholder="Enter Todo here" ref={CurrInput} />
        </div>
        <div className="col-4">
          <input type="date" ref={CurrDate} />
        </div>
        <div className="col-2">
          <button type="submit" className="btn btn-success  kg-button">
            <IoIosAddCircleOutline />
          </button>
        </div>
      </form>
    </div>
  );
}
export default AppTodo;
