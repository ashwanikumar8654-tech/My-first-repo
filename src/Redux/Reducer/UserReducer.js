import { ActionType } from "../ActionType"

const initialState = {
    users: []
}

 export const UserReducer = (state= initialState, action)=>{
    switch(action.type){
        case ActionType.GETALLDATA:
            return {
                users: action.payload
            }
        default:
            return state;
    }

}