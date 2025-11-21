//import { useState } from "react"
import React, {useState} from 'react'

export default function TextForm(props) {
  const notify = (message, type = 'success') => {
    if (props.showAlert) {
      props.showAlert(message, type);
    }
  };

  const handelOnclickUpper = () =>{
    //console.log('I am Clicked ' + text);
    let newTxt = text.toUpperCase();
    setText(newTxt);
    notify('Converted to uppercase');
  }

  const handelOnclickLower = () =>{
    //console.log('I am Clicked ' + text);
    let newTxt = text.toLowerCase();
    setText(newTxt);
    notify('Converted to lowercase');
  }
//////////////////////////////////////////////////////////
const handelOnclickCapitalized = () =>{
  let newTxt = text.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  setText(newTxt);
  notify('Each word capitalized');
}
//////////////////////////////////////////////////////////
  const handelOnclickRemoveExtraSpace = () =>{
    //console.log('I am Clicked ' + text);
    let newTxt = text.split(/[,]+/);
    setText(newTxt.join(" "));
    notify('Extra spaces removed');
  }
//////////////////////////////////////////////////////////////
  const handelOnclickClear = () =>{
    console.log('I am Clicked ' + text);

    //let newTxt = text.val(" ");
    let newTxt = document.getElementById("myscl").value='';
    setText(newTxt);
    notify('Text cleared');
  }

  const handelOnChange = (e) =>{
    console.log(e);
    setText(e.target.value);
  }


  //State Variable Set
  const [text, setText] = useState('');

//////////////////////////////////////////////////////////////////////////////

    const firstLetterCapital=()=>{
      const newText =text.charAt(0).toUpperCase() + text.substring(1);
      setText(newText);
      notify('First letter capitalized');
    }

    ////////////////////// Working /////////////////
    const handelOncopy = () =>{
      // Get the text field
      var copyText = document.getElementById("myscl");
    
      // Select the text field
      copyText.select();
      copyText.setSelectionRange(0, 99999); // For mobile devices
    
      // Copy the text inside the text field
      navigator.clipboard.writeText(copyText.value);
      
      // Alert the copied text
      notify('Text copied to clipboard');
      //setText(('#pasteTxt').text(copyText.value));

      document.getElementById("pasteTxt").innerHTML = copyText.value;

      //setText(copyText.value)
    }

/////////////////////////////////////////////////////////////////////////////////////

  //var newTxt = setText("hari he");
  return (
    <>
      <div id="textFormData" className='container my-3'>
          <h1 style={{color: props.mode === 'dark'?'white':'black'}}>{props.heading}</h1>
          <div className="mb-3">
              <label htmlFor="exampleFormControlTextarea1" className="form-label">{props.title}</label>
              <textarea className="form-control" style={{backgroundColor: props.mode === 'dark'?'white':'gray', color: props.mode === 'dark'?'black':'#fff'}} onChange={handelOnChange} id="myscl" value={text} rows="8"></textarea>
          </div>
            <button className="btn btn-primary mx-1" onClick={handelOnclickUpper}>Change to Upper</button>
            <button className="btn btn-primary mx-1" onClick={handelOnclickLower}>Change to Lower Case</button>
            <button className="btn btn-primary mx-1" onClick={handelOnclickRemoveExtraSpace}>Remove Extra Space</button>
            <button className="btn btn-primary mx-1" onClick={handelOncopy}>Copy Text</button>
            <button className="btn btn-primary mx-1" onClick={firstLetterCapital}>First Capital</button>
            <button className="btn btn-primary mx-1" onClick={handelOnclickClear}>Clear Text</button>
            <button className="btn btn-primary mx-1" onClick={handelOnclickCapitalized}>Word Capitalized</button>
      </div>

      <div id="textFormData" className='container my-3' style={{color: props.mode === 'dark'?'#fff':'black'}}>
        <h2> Text Summery</h2>
        <p> You Have {text.length} Charecters.</p>
        <p> You Have {text.split(" ").length-1} Words. </p>
        <h2>Preview</h2>
        <p>{text.length>0 ? text : 'Enter Here'}</p>
        {/* <p>{text}</p> */}
        <h2>Paste Data</h2>
        <p id="pasteTxt"></p>
      </div>
    </>
    
  )
}
