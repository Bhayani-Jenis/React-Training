import React, { useState } from 'react'


type task = {
    id: number,
    title: string,
    complete: boolean
}

type ProductCardProps = {
    task: task,
    onDelete: (id: number) => void
    onToggle: (id: number) => void
}

const ProductCard = ({ task, onDelete, onToggle }: ProductCardProps) => {


    console.log("product Card Rendered", task.id);

    return (
        <div className="task-card">
            <>
                <p>{task.id}</p>
                <h1 className={`${task.complete ? "complete" : ""}`}>{task.title}</h1>
                <div className="completed">
                    <input type='checkbox' name='complete' id='complete' onChange={() => onToggle(task.id)} />
                    <label htmlFor="complete">Complete</label>
                </div>

                <button onClick={() => onDelete(task.id)}>Delete</button>
            </>
        </div>
    )
}

export default React.memo(ProductCard)
