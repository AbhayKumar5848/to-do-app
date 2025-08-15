import { useReducer } from "react";
import { createContext } from "react";

export const TodoValues = createContext({
  todoCurr:[],
  onButtonClick: ()=>{},
  onDeleteButton: ()=>{}, 
});
const toDoItemsReducer = (currTodoItems,action) => {
  let newTodoItems=currTodoItems;
  if (action.type === "NEW_ITEM") {
      newTodoItems=[
        ...currTodoItems,
        {
          name:action.payload.currInput, dueDate: action.payload.currDate
        }
      ]
    }
   else if (action.type === "DELETE_ITEM") {
    newTodoItems=currTodoItems.filter((item) => item.name !== action.payload.name);
   }
  return newTodoItems;
};

const TodoItemsContextProvider=({children})=>{
    const [todoCurr, dispatchtoDoItems] = useReducer(toDoItemsReducer, []);
    
      const onButtonClick = (currInput, currDate) => {
        const newItemAction = {
          type: "NEW_ITEM",
          payload: {
            currInput,
            currDate,
          },
        };
        dispatchtoDoItems(newItemAction);
      };
  
    const onDeleteButton = (toDoName) => {
  
      const newItems = {
        type: "DELETE_ITEM",
        payload:{
          name:toDoName,
        }
      };
      dispatchtoDoItems(newItems);
    };
  return(
    <TodoValues.Provider value={{todoCurr,
      onButtonClick,
      onDeleteButton 
    }}>{children}</TodoValues.Provider>
  );
};
export default TodoItemsContextProvider;

