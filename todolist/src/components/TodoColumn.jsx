import React from "react";

import "./TodoColumn.css";
import TodoCard from "./TodoCard";

const TodoColumn = ({ title, icon, todos, status, handleDelete }) => {
    return (
        <section className='todo_column'>
            <h2 className='todo_column_heading'>
                <img className='todo_column_icon' src={icon} alt='' /> {title}
            </h2>

            {todos.map(
                (todo, index) =>
                    todo.status === status && (
                        <TodoCard
                            key={index}
                            title={todo.todo}
                            tags={todo.tags}
                            handleDelete={handleDelete}
                            index={index}
                        />
                    )
            )}
        </section>
    );
};

export default TodoColumn;
