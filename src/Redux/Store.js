import { createStore } from "redux";
import { MainReducer } from "./MainReducer";


const store = createStore(MainReducer)

export default store;