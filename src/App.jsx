import AppName from "./components/AppName";
import AppTodo from "./components/AppTodo";
import ToDoItems from "./components/toDoitems";
import WelcomeMessage from "./components/welcomemessage";
import "./App.css";
import TodoItemsContextProvider, { TodoValues } from "./store/context";

function App() {
  return (
    <TodoItemsContextProvider>
      <center className="container text-center">
        <AppName />
        <AppTodo />
        <WelcomeMessage></WelcomeMessage>
        <ToDoItems></ToDoItems>
      </center>
    </TodoItemsContextProvider>
  );
}
export default App;
