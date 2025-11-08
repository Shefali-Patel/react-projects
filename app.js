const reactWrapper = React.createElement("div", { id: "react-wrapper" }, [
    React.createElement("div", { id: "left-side" }, [
        React.createElement("div", { className: "heading"}, "This is 1st heading"),
        React.createElement("div", { className: "heading" }, "This is 2nd heading")
    ]),
    React.createElement("div", { id: "right-side" }, [
        React.createElement("div", { className: "heading" }, "This is 1st heading"),
        React.createElement("div", { className: "heading" }, "This is 2nd heading")
    ])
]);


console.log(reactWrapper.type); //object


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(reactWrapper);