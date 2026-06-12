import React,{useState}from 'react'

const TextForm = (props) => {
    const handleUpperClick = () =>{
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to UpperCase", "success");
    };

    const handleLowerClick = () =>{
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to LowerCase", "success");
    };
    const capitalClick = () =>{
        let newText = text.charAt(0).toUpperCase() + text.slice(1);
        setText(newText);
        props.showAlert("First Letter Capitalized", "success"); 
    };
     const copyClick = () =>{
        navigator.clipboard.writeText(text);
        props.showAlert("Text Copied to Clipboard", "success");
    };
    const clearText = () =>{
        setText('');
        props.showAlert("Text Cleared", "success");
    };
    const handleOnChange = (event) =>{
        setText(event.target.value);
    };
    const [text, setText] = useState('');
    return (
        <>
        <div className='container' style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>

            <h1>{props.heading} </h1>
            <div className="mb-3">
                <textarea className="form-control" value={text} onChange={handleOnChange} style={{ backgroundColor: props.mode === 'dark' ? '#2f3133' : 'white', color: props.mode === 'dark' ? 'white' : 'black' }} id="text" rows="8"></textarea>
            </div>  
            <button className="btn btn-primary mx-2 my-1" onClick={handleUpperClick}>Convert to UpperCase</button>
            <button className="btn btn-primary mx-2 my-1" onClick={handleLowerClick}>Convert to LowerCase</button>
            <button className="btn btn-primary mx-2 my-1" onClick={capitalClick}>First Letter Capital</button>
            <button className="btn btn-primary mx-2 my-1" onClick={copyClick}>Copy to Clipboard</button>
            <button className="btn btn-primary mx-2 my-1" onClick={clearText}>Clear Text</button>
        </div>
        <div className="container my-3" style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
            <h2>Your Text Summary</h2>
            <p>{text.split(/\s+/).filter((element) => element.length !== 0).length} words and {text.length} characters</p>
            <p>{0.008 * text.split(/\s+/).filter((element) => element.length !== 0).length} Minutes to read</p>

            <h2>Preview</h2>
            <p>{text.length>0 ? text : "Enter text in the textbox above to preview it here."}</p>
        </div>
        </>
    )
}

export default TextForm
