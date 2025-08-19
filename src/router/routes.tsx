import {createBrowserRouter} from "react-router-dom";
import {Layout} from "../components/common/layout/Layout.tsx";
import {SourceSelector} from "../components/common/source-selector/SourceSelector.tsx";
import {UsersPlaceholderPage} from "../pages/users-pages/UsersPlaceholderPage.tsx";
import {UsersDummyPage} from "../pages/users-pages/UsersDummyPage.tsx";
import {PostsDummyPage} from "../pages/posts-page/PostsDummyPage.tsx";
import {PostsPlaceholderPage} from "../pages/posts-page/PostsPlaceholderPage.tsx";
import {CommentsPlaceholderPage} from "../pages/comments-page/CommentsPlaceholderPage.tsx";
import {CommentsDummyPage} from "../pages/comments-page/CommentsDummyPage.tsx";

export const routes = createBrowserRouter([
    {
        path: '/',
        element: <Layout/>,
        children: [
            {
                path: 'users',
                element: <SourceSelector/>,
                children: [
                    { path: 'jsonplaceholder', element: <UsersPlaceholderPage/> },
                    { path: 'dummyjson', element: <UsersDummyPage/> },
                ]
            },
            {
                path: 'posts',
                element: <SourceSelector/>,
                children: [
                    { path: 'jsonplaceholder', element: <PostsPlaceholderPage/> },
                    { path: 'dummyjson', element: <PostsDummyPage/> },
                ]
            },
            {
                path: 'comments',
                element: <SourceSelector/>,
                children: [
                    { path: 'jsonplaceholder', element: <CommentsPlaceholderPage/> },
                    { path: 'dummyjson', element: <CommentsDummyPage/> },
                ]
            }
        ]
    }
]);