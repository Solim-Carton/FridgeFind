import { Link } from "react-router-dom";

export default function notfound() {
    return (
        <>
        <h1>Page Not Found</h1>\
        <p className = "empty">
            That Adress does not exist. <Link to ="/">Back to fridge </Link>
        </p>
        </>
    )
}