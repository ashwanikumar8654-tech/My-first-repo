import { ActionType } from "../ActionType"

const initialState= {
        count: 1,
    }
    export const CounterReducer = (state = initialState,action)=>{
        switch(action.type){
            case ActionType.INCREAMENT:
                return{
                    count: state.count+1
                }
            case ActionType.DECREAMENT:
                return{
                    count: state.count-1
                }
            default:
                return state;
        }
    }