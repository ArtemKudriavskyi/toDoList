import { useState } from "react";

export default function Item({ title, id, status, date, foo }) {
  const [checked, setChecked] = useState(status);
  const classes = ["to-do"];

  if (checked) {
    classes.push("status");
  }
  function updateStatus() {
    setChecked(!checked);
    const storeTodos = JSON.parse(localStorage.getItem("tasks"));

    storeTodos.map((elem) => {
      if (elem.id === id) {
        elem.status = !checked;
      }
      return true;
    });
    localStorage.setItem("tasks", JSON.stringify(storeTodos));
    foo();
  }

  const [visible, setVisible] = useState(true);
  function removeElement() {
    setVisible((prev) => !prev);
    const storedTodos = JSON.parse(localStorage.getItem("tasks"));
    let filterTodos = storedTodos.filter((item) => {
      if (item.id !== id) {
        return true;
      } else {
        return false;
      }
    });
    localStorage.setItem("tasks", JSON.stringify(filterTodos));
  }
  return (
    <>
      {visible && (
        <li className={classes.join(" ")}>
          <label>
            <input
              checked={checked}
              onChange={updateStatus}
              type="checkbox"
            ></input>
            <span>{title}</span>
            <div>
              <p>{date}</p>
              <i onClick={removeElement} className="material-icons red-text">
                X
              </i>
            </div>
          </label>
        </li>
      )}
    </>
  );
}
