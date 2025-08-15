import { useContext } from "react";
import { TodoValues } from "../store/context";

const WelcomeMessage=()=>{
  const Todo=useContext(TodoValues);
   return ( Todo.length===0 && <h3>Enjoy Your day</h3>)
}
export default WelcomeMessage;