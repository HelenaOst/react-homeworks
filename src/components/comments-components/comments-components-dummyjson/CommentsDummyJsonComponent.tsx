import {useEffect, useState} from "react";
import type {ICommentDummy} from "../../../models/models-dummyjson/ICommentDummy.ts";
import {getService} from "../../../services/api.service.ts";
import {CommentDummyJsonComponent} from "./CommentDummyJsonComponent.tsx";


export const CommentsDummyJsonComponent = () => {
    const [comments, setComments] = useState<ICommentDummy[]>([])

    useEffect(() => {
        getService.getCommentsOfDummyJson()
            .then(allComments => setComments(allComments))
    }, []);


    return (
        <div>
            <h2>Comments DummyJson content</h2>
            {comments.map((comment: ICommentDummy) =>
            {
                return (
                    <CommentDummyJsonComponent key={comment.id} comment={comment} />
                )
            })}
        </div>
    );
};