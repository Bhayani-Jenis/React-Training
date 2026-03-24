import { useCallback, useMemo, useState } from "react"
import ProductCard from "./ProductCard"

type task = {
    id: number,
    title: string,
    complete: boolean

}

const TaskPage = () => {
    const [tasks, setTasks] = useState<task[]>([])
    const [input, setInput] = useState("")
    const [filter, setFilter] = useState("")

    const addTask = useCallback(() => {
        if (!input) return
        setTasks(prev => [...prev, { id: Date.now(), title: input, complete: false }])
        setInput("")
    }, [input])

    const onDelete = useCallback((id: number) => {
        setTasks(prev => prev.filter(x => x.id !== id))
    }, [])

    const onToggle = useCallback((id: number) => {
        setTasks(prev => prev.map(task => {
            if (task.id == id) return { ...task, complete: !task.complete }
            else return task
        }))
    }, [])

    const filteredTask = useMemo(() => {
        if (filter === "completed") return tasks.filter(x => x.complete)
        if (filter === "notcompleted") return tasks.filter(x => !x.complete)
        return tasks;
    }, [filter, tasks])

    const handleClear=useCallback(()=>{
        setTasks([])
    },[])

    return (
        <div className="main-container">
            <div className="search">
                <label htmlFor="title"></label>
                <input type="text" id="title" value={input} onChange={(e) => setInput(e.target.value)} placeholder="enter Task Title Here...." />
                <button onClick={addTask}>Add Task</button>

                <select name="filterbycomplete" id="" onChange={(e) => setFilter(e.target.value)}>
                    <option value="">All Task</option>
                    <option value="completed">Completed Task</option>
                    <option value="notcompleted">Not Completed Tasks</option>
                </select>
                <button onClick={handleClear}>Clear All Tasks</button>
            </div>
            <div className="task-list">
                {
                    filteredTask.map((task) => (
                        <ProductCard key={task.id} task={task} onDelete={onDelete} onToggle={onToggle} />
                    ))
                }
            </div>
        </div>
    )
}

export default TaskPage
