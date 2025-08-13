import {Outlet} from "react-router-dom";
import {PostsComponent} from "../../components/posts-components/PostsComponent.tsx";

export const PostsPage = () => {
    return (
        <div>
            <PostsComponent/>
            <hr/>
            <Outlet/>
        </div>
    );
};