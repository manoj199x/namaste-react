const heading = React.createElement( "h1", {  class : "bold" }, "Hello world from react" );
const root = ReactDOM.createRoot( document.getElementById('root') );
root.render(heading);


console.log(heading);