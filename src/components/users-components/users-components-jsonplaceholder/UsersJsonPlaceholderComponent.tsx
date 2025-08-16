import {useEffect, useState} from "react";
import type {IUserJsonplaceholder} from "../../../models/models-jsonplaceholder/IUserJsonplaceholder.ts";
import {getService} from "../../../services/api.service.ts";
import {UserComponentJsonplaceholder} from "./UserComponentJsonplaceholder.tsx";

export const UsersJsonPlaceholderComponent = () => {
    const [users, setUsers] = useState<IUserJsonplaceholder[]>([]);

    useEffect(() => {
        getService.getUsersOfJsonPlaceholder()
            .then(allUsersJsonplaceholder => setUsers(allUsersJsonplaceholder));
    }, []);
    return (
        <div>
            <h2>USERS of JSONplaceholder:</h2>
            {users.map((user) => {
                return (
                    <UserComponentJsonplaceholder key={user.id} user={user}/>
                )
            })}
        </div>
    );
};