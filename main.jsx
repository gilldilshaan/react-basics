import React from "react";
import {createRoot} from "react-dom/client";
// const h1=document.querySelector("hi");
// h1.innerText="Heading";
// h1.id="h1";
// document.querySelector("body").appendChild(h1);


const h1=React.createElement("h1",{id:"h1"}, "Heading");
const root=createRoot(document.querySelector("#root"));
root.render(
    h1
);