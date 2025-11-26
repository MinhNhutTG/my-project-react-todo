function Input({ dispatch }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        const content = e.target.elements.inputName.value;
        if (content) {
            const prioritize = e.target.elements.selectOption.value;
            const timestamp = new Date().toLocaleString("vi-VN");
            const id = Date.now();
            dispatch({
                type: "CREATE",
                item: {
                    id: id,
                    content: content,
                    prioritize: prioritize,
                    date: timestamp
                }

            })
        }

    }
    return (<>
        <form onSubmit={handleSubmit}>
            <div className="row g-2 align-items-center mb-3">

                <div className="col-md-7">
                    <input id="taskInput" className="form-control task-input" placeholder="Thêm công việc mới... (ví dụ: Gửi email cho khách)" aria-label="Thêm công việc" name="inputName" />
                </div>
                <div className="col-md-3">
                    <select id="prioritySelect" className="form-select" name="selectOption" >
                        <option value="low">Thấp</option>
                        <option value="medium" selected>Trung bình</option>
                        <option value="high">Cao</option>
                    </select>
                </div>
                <div className="col-md-2 d-grid">
                    <button id="addBtn" className="btn btn-primary" >Thêm</button>
                </div>


            </div>
        </form>
    </>)
}

export default Input;