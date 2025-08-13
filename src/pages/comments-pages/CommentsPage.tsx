import {Outlet} from "react-router-dom";
import {CommentsComponent} from "../../components/comments-components/CommentsComponent.tsx";

export const CommentsPage = () => {
    return (
        <div>
            <CommentsComponent/>
            <hr/>
            <Outlet/>
        </div>
    );
};