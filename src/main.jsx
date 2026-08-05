// import React from "react";
// import { createRoot } from "react-dom/client";

// // Plain JavaScript DOM code (commented out)
// // const h1 = document.createElement("h1");
// // h1.innerText = "Heading";
// // h1.id = "h1";
// // document.querySelector("body").appendChild(h1);

// // Span
// const span = React.createElement(
//   "span",
//   { className: "colorBlue" },
//   "Span Content"
// );

// // Heading
// const h1 = React.createElement(
//   "h1",
//   { align: "center" },
//   "Heading tag created using React"
// );

// // Paragraph
// const p = React.createElement(
//   "p",
//   null,
//   "Paragraph created using React Create Element"
// );

// // Image
// const img = React.createElement("img", {
//   src: "https://picsum.photos/200",
//   alt: "Random Image",
//   width: "200",
// });

// // Parent Div
// const div = React.createElement(
//   "div",
//   null,
//   h1,
//   p,
//   img,
//   span
// );

const div=<div>
  <h1>Some kind of heading content</h1>
  <p>Some kind of paragraph content</p>
  <img src="https://picsum.photos/200" alt="Random Image" width="200" />
  <span className="colorBlue">Span Content</span>
</div>


const root = createRoot(document.querySelector("#root")).render(
  div
);