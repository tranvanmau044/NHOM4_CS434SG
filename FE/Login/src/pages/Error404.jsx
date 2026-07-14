import { Link } from "react-router-dom";
import "../styles/Error404.css";

function Error404() {
    return (
        <div className="error-page">
            <h1>404</h1>
            <p>Trang không tồn tại</p>

            <Link to="/">
                Quay lại đăng nhập
            </Link>
        </div>
    );
}

export default Error404;