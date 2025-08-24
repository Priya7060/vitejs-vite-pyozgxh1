import { useState } from 'react'

import './App.css'

function App() {
  const[formData,setFormData]=useState( {
    firstName:"",
    lastName:"",
    email:"",
    comments:"",
    isVisible:false,
    mode:"",
    favCar:""}
   );

function changeHandler(event){
  const{name,value,checked,type}=event.target;
  setFormData(prevState=>{
    return {
      ...prevState,
      [name]:type==="checkbox" ? checked : value
    };
  });
}


function submitHandler(event){
  event.preventDefault();
  //print
  console.log(formData);
}

  return (
    <div className="App">
    <form  onSubmit={submitHandler}>

      <input
        type="text"
        placeholder="first name"
        onChange={changeHandler}
        name="firstName"
        value={formData.firstName}/>

        <br/><br/> 
      <input 
        type="text"
        placeholder="last name"
        onChange={changeHandler}
        name="lastName"
        value={formData.lastName}/>

        <br/> <br/> 
       <input 
       type="email"
       placeholder="enter your email here"
       onChange={changeHandler}
       name="email"
       value={formData.email}/>

        <br/> <br/> 
        <textarea 
        placeholder='enter yours comments here'
        onChange={changeHandler}
        name="comments"
        value={formData.comments}/>

        <br/> <br/>
        <input 
        type="checkbox"
        onChange={changeHandler}
        name="isVisible"
        id="isVisible"
        checked={formData.isVisible}
        />
        <label htmlFor="isvisible">am i visible ?</label>

        <br/><br/>

        <fieldset>
          <legend>Mode:</legend>

          <input type="radio"
        onChange={changeHandler}
        name="mode"
        value="online mode"
        id="online mode"
        checked={formData.mode==="online mode"}
        />
        <label htmlFor="mode">online mode</label>

        <br/>
        <input type="radio"
        onChange={changeHandler}
        name="mode"
        value="offline mode"
        id="offline mode"
        checked={formData.mode==="offline mode"}
        />
        <label htmlFor="mode">offline mode</label>


        </fieldset>
        
        <label htmlFor="favCar">tell me your fav car</label> <br/>
        <select 
        name="favCar" 
        id="favCar"
        onChange={changeHandler}
        value={formData.favCar}
        >

         <option value="scorpio">scorpio</option> 
         <option value="defender">defender</option> 
         <option value="thar">thar</option> 
         <option value="legender">legender</option> 
         <option value="alto">alto</option>

        </select>
        
        <br/><br/>
        <input 
        type="submit"
        />



      </form>

       

    </div>
  )
}

export default App
