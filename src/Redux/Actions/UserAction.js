import { ActionType } from "../ActionType"

export const GetAllData = ()=>{
    const users = [
      { name: "amit", age: 28, location: "noida", number: 2433232324 },
      { name: "sahil", age: 20, location: "delhi", number: 244368742 },
      { name: "suresh", age: 15, location: "up", number: 473643 },
      { name: "mohit", age: 25, location: "goa", number: 347634 },
      { name: "nitin", age: 19, location: "samaypur", number: 656 }
    ] 
    return {
        type: ActionType.GETALLDATA, payload: users 
    }
}