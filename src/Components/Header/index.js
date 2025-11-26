function Header() {
    return (<>
        <div className="d-flex align-items-center justify-content-between mb-3">
            <div>
                <h2 className="mb-0">My Tasks</h2>
                <small className="text-muted">Quản lý công việc, xong là check ✅</small>
            </div>
            <div className="text-end">
                <span className="badge badge-accent rounded-pill px-3 py-2">Today <strong id="todayCount">0</strong></span>
            </div>
        </div>
    </>)
}

export default Header;