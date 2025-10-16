import React from "react";

import "./TodoCard.css";
import Tag from "./Tag";
import deleteIcon from "../assets/delete.png";

const TodoCard = ({ title, tags, handleDelete, index }) => {
    return (
        <article className='todo_card'>
            <p className='todo_text'>{title}</p>

            <div className='todo_card_bottom_line'>
                <div className='todo_card_tags'>
                    {tags.map((tag, index) => (
                        <Tag key={index} tagName={tag} selected />
                    ))}
                </div>
                <div
                    className='todo_delete'
                    onClick={() => handleDelete(index)}>
                    <img src={deleteIcon} className='delete_icon' alt='' />
                </div>
            </div>
        </article>
    );
};

export default TodoCard;
