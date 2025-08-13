import {Link} from "react-router-dom";

export const CommentsComponent = () => {
    return (
        <ul>
            <li>
                <Link to={'jsonplaceholder'}>❗JSONplaceholder❗</Link>
            </li>
            <li>
                <Link to={'dummyjson'}>❗DUMMYjson❗</Link>
            </li>
        </ul>
    );
};