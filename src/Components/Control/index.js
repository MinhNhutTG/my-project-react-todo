function Control({status,setFilter}){
    return (<>

    <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
            <div className="btn-group" role="group">
              <button className={"btn btn-sm " + (status === "all" ? "btn-primary" : "")} data-filter="all" onClick={()=> setFilter("all")}>Tất cả</button>
              <button className={"btn btn-sm " + (status === "active" ? "btn-primary " : "")}  data-filter="active" onClick={()=> setFilter("active")}>Chưa xong</button>
              <button className={"btn btn-sm " + (status === "completed" ? "btn-primary" : "")}  data-filter="completed" onClick={()=> setFilter("completed")}>Đã xong</button>
            </div>

            <div className="ms-auto d-flex gap-2 align-items-center">
              <div className="form-check form-switch">
                <input className="form-check-input" id="darkSwitch" type="checkbox"/>
                <label className="form-check-label small" for="darkSwitch">Chế độ tối</label>
              </div>
              <button id="clearCompleted" className="btn btn-sm btn-outline-danger">Xoá đã xong</button>
            </div>
          </div>
    
    </>)
}

export default Control;