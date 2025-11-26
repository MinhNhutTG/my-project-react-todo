function TaskItem({ task ,dispatch}) {
    const handleEdit = (id)=>{
        const newContent = prompt("Nhập vào nội dung mới:" , task.content);
        dispatch({
            type: "EDIT",
            item:{
                id: id,
                content: newContent
            }
           
        })
    }
    return (<>
        <div className="list-group-item d-flex align-items-center justify-content-between todo-item">
            <div className="d-flex align-items-center">
                <input className="form-check-input me-3" type="checkbox" />
                <div>
                    <div className="fw-semibold">{task.content}</div>
                    <div className="small text-muted">Thêm: {task.date}</div>
                </div>
            </div>
            <div className="d-flex align-items-center gap-2">
                <span className={"priority-dot " + (task.prioritize === "high" ? "priority-high" : task.prioritize === "medium" ? "priority-medium": "priority-low")} ></span>
                <button className="btn btn-sm btn-light edit-btn" data-id={task.id} title="Sửa" onClick={()=>handleEdit(task.id)}><i class="bi bi-pencil"></i></button>
                <button className="btn btn-sm btn-outline-danger del-btn" data-id={task.id} title="Xóa" onClick={()=>dispatch({type:"DELETE",id:task.id})} ><i class="bi bi-trash"></i></button>
            </div>
        </div>
    </>)
}

export default TaskItem;