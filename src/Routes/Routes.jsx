
import Home from "../Components/Home";
import Child1 from "../Components/Child1";
import Child2 from "../Components/Child2";
import Child3 from "../Components/Child3";
import Child4 from "../Components/Child4";
import Child5 from "../Components/Child5";
import ReduxBtn from "../Components/ReduxBtn";
import CrudApp from "./../Components/CrudApp";
import Auth0 from "../Components/Auth0";

export const Allfile = [
    { path: "/", element: <Home />, label: "Home" },
    { path: "/child1", element: <Child1 />, label: "Child1" },
    { path: "/child2", element: <Child2 />, label: "Child2" },
    { path: "/child3", element: <Child3 />, label: "Child3" },
    { path: "/child4", element: <Child4 />, label: "Child4" },
    { path: "/child5", element: <Child5 />, label: "Child5" },
    { path: "/ReduxBtn", element: <ReduxBtn />, label: "ReduxBtn" },
    { path: "/crudapp", element: <CrudApp />, label: "CrudApp" },
    { path: "/auth0", element: <Auth0 />, label: "Auth0" },
]