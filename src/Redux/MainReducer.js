import { combineReducers } from "redux";
import { CounterReducer } from "./Reducer/CounterReducer";
import { UserReducer } from "./Reducer/UserReducer";

export const MainReducer = combineReducers({
    CounterReducer: CounterReducer,
    UserReducer: UserReducer
})