import type {FC} from "react";
import type {IUserDummy} from "../../../models/models-dummyjson/IUserDummy.ts";

type UserDummyJsonProps = {
    user: IUserDummy
}

export const UserComponentDummyJson:FC<UserDummyJsonProps> = ({user}) => {
    return (
        <div>
            ✅{user.firstName} {user.lastName}
        </div>
    );
};