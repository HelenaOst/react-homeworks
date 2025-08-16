import {useEffect, useState} from "react";
import type {IUserDummy} from "../../../models/models-dummyjson/IUserDummy.ts";
import {getService} from "../../../services/api.service.ts";
import {UserComponentDummyJson} from "./UserComponentDummyJson.tsx";

export const UsersComponentDummyJson = () => {
    const[users, setUsers] = useState<IUserDummy[]>([]);

    useEffect(() => {
        getService.getUsersOfDummyJson()
            .then(allUsersOfDummy => setUsers(allUsersOfDummy));
    }, [])
    return (
        <div>
            <h2>USERS of DummyJSON:</h2>
            {users.map((user) => {
                return (
                    <UserComponentDummyJson key={user.id} user={user}/>
                )
            })}
        </div>
    );
};