import type {FC} from "react";
import type {IUserJsonplaceholder} from "../../../models/models-jsonplaceholder/IUserJsonplaceholder.ts";

type UserJsonplaceholderProps = {
    user:IUserJsonplaceholder
}
export const UserComponentJsonplaceholder: FC<UserJsonplaceholderProps> = ({user}) => {
    return (
        <div>
            ✅{user.name}
        </div>
    );
};