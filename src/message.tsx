 function onClick()
 {    
    alert("Button clicked!");
 }
 function Message(){
    return (
    <div><h1>Hello from Message component!</h1>
    <button onClick={onClick}>Click me</button></div>
    );
 }

export default Message;