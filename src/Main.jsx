import { useEffect, useState } from "react";
import List from "./components/List";
import { v4 as uuidv4 } from "uuid";

function Main() {
  const [tasks, setTasks] = useState(() => {
    const storedTodos = localStorage.getItem("tasks");
    if (!storedTodos) {
      return [];
    } else {
      return JSON.parse(storedTodos);
    }
  });
  const [taskTitle, setTaskTitle] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    
    countChecked();
  }, [tasks]);

  
  const addTask = (e) => {
    const storedTodos=JSON.parse(localStorage.getItem('tasks'));
    const date=new Date().toLocaleString();
    if (e.key === "Enter" && e.target.value !== "") {
      setTasks([...storedTodos, { id: uuidv4(), title: taskTitle, status: false ,date:date}]);
      setTaskTitle("");
    }
  };

  const date = new Date();
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const month = monthNames[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();

  const  [count,setCount]=useState(0);
  function countChecked(){
    
    let data=JSON.parse(localStorage.getItem('tasks'));
    let amount=0;
    data.forEach(item=>{
        if(!item.status) {
            amount++;
            
        }
    })
    
    setCount(amount);
  }

  return (
    <div className="container">
      <h1>Note your tasks</h1>
      <span>{month+' '+day+', '+year}</span>
      <p>незавершених нотатків: {count}</p>

      <div className="input-field">
        <input
          value={taskTitle}
          onChange={(event) => setTaskTitle(event.target.value)}
          onKeyDown={addTask}
          type="text"
        ></input>
        <label>Task name</label>
      </div>

      <List tasks={tasks} foo={countChecked}></List>
    </div>
  );
}
export default Main;
