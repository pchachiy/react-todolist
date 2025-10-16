import React, { useState } from "react";

import "./TodoForm.css";
import Tag from "./Tag";

const TodoForm = ({ setTodos }) => {
  const [todoData, settodoData] = useState({
    todo: "",
    status: "todo",
    tags: [],
  });

  console.log("todo Data :", todoData);

  const checkTag = (tag) => {
    return todoData.tags.some((item) => item === tag);
  };

  const selectTag = (tag) => {
    if (todoData.tags.some((item) => item === tag)) {
      const filterTags = todoData.tags.filter((item) => item !== tag);
      settodoData((prev) => {
        return { ...prev, tags: filterTags };
      });
    } else {
      settodoData((prev) => {
        return { ...prev, tags: [...prev.tags, tag] };
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    settodoData((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(todoData);
    setTodos((prev) => {
      return [...prev, todoData];
    });
    settodoData({
      todo: "",
      status: "todo",
      tags: [],
    });
  };
  return (
    <header className="app_header">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="todo"
          value={todoData.todo}
          className="todo_input"
          placeholder="Enter your todo"
          onChange={handleChange}
        />

        <div className="todo_form_bottom_line">
          <div>
            <Tag
              tagName="HTML"
              selectTag={selectTag}
              selected={checkTag("HTML")}
            />
            <Tag
              tagName="CSS"
              selectTag={selectTag}
              selected={checkTag("CSS")}
            />
            <Tag
              tagName="JavaScript"
              selectTag={selectTag}
              selected={checkTag("JavaScript")}
            />
            <Tag
              tagName="React"
              selectTag={selectTag}
              selected={checkTag("React")}
            />
          </div>

          <div>
            <select
              name="status"
              value={todoData.status}
              className="todo_status"
              onChange={handleChange}
            >
              <option value="todo">To do</option>
              <option value="doing">Doing</option>
              <option value="done">Done</option>
            </select>
            <button type="submit" className="todo_submit">
              + Add todo
            </button>
          </div>
        </div>
      </form>
    </header>
  );
};

export default TodoForm;
