import React, {useState} from 'react'
export default function TextForm(props) {
    const handleExSpaceClick = () => {
        console.log("extra space was clicked");
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
        props.showAlert("Extra spaces removed","success");
    }
    const handleCopyClick = () => {
        console.log("copy was clicked");
        var text = document.getElementById("myBox");
        text.select();
        navigator.clipboard.writeText(text.value);
        props.showAlert("Text copied to clipboard","success");
    }
    const handleUpClick = ()=>{
        console.log("Uppercase was clicked");
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to uppercase","success");
    }
    const handleOnChange = (event)=>{//<-- event handler for text area change
        console.log("On change");
        setText(event.target.value);
    }
    const handledwClick = ()=>{
        console.log("Lowercase was clicked");
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to lowercase","success");
    }
    const handleCpClick = ()=>{
        console.log("Capitalise was clicked");
let capitalizedSentence = text.split(' ').map(text => text.charAt(0).toUpperCase() + text.slice(1).toLocaleLowerCase()).join(' ');
        setText(capitalizedSentence);
        props.showAlert("Converted to capitalise","success");
    }
    const handleClClick = ()=>{
        console.log("clear was clicked");
        let newText = "";
        setText(newText);
        props.showAlert("Text cleared","success");
    }
  
    const [text, setText] = useState(''); //<-- hooks
    const wordCount = text.trim().length === 0 ? 0 : text.trim().split(/\s+/).filter(Boolean).length;
    const readingMinutes = (0.008 * wordCount).toFixed(2);
    return (
        <><div className="container" style={{color: props.mode==='dark' ? 'white' : 'black'}}>
        <h1 className="mb-2" >{props.heading}</h1>
        <div className="mb-3">
    </div>
    <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark' ? 'black' : 'white',color: props.mode==='dark' ? 'white' : 'black'}} id="myBox" rows="8"></textarea>
    <button className="btn btn-primary mx-1 my-1" disabled={text.length === 0} onClick={handleUpClick} >Convert to Uppercase</button>
    <button className="btn btn-primary mx-1 my-1" disabled={text.length === 0} onClick={handledwClick} >Convert to lowercase</button>
    <button className="btn btn-primary mx-1 my-1" disabled={text.length === 0} onClick={handleCpClick} >Convert to capitalise</button>
    <button className="btn btn-primary mx-1 my-1" disabled={text.length === 0} onClick={handleClClick} >Clear</button>
    <button className="btn btn-primary mx-1 my-1" disabled={text.length === 0} onClick={handleCopyClick} >Copy to Clipboard</button>
    <button className="btn btn-primary mx-1 my-1" disabled={text.length === 0} onClick={handleExSpaceClick} >remove extra Spaces</button>
</div>
<div className="container my-3" style={{backgroundColor: props.mode==='dark' ? 'black' : 'white',color: props.mode==='dark' ? 'white' : 'black'}}>
    <h2>Your text summary</h2>
    <p>{wordCount} words {text.length} characters</p>
    <p>{readingMinutes} Minutes read</p>
    <h2>Preview</h2>
    <pre style={{whiteSpace:'pre-wrap', wordBreak:'break-word', margin:0}}>
  {text.length>0 ? text : 'Nothing to preview'}
</pre>
</div>
</>
    )
}
