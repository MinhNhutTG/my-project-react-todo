import TaskItem from "../TaskItem"
function TaskList({tasks , dispatch}) {
    return (<>
        <div id="taskList" className="list-group mb-3">
            {tasks && tasks.map(item=>{
                return (
                    <TaskItem task={item} dispatch={dispatch} ></TaskItem>
                )
            })}
        </div>
    </>)
}


export default TaskList;