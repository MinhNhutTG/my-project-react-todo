
import './App.css';
import Header from "./Components/Header"
import Input from './Components/Input';
import Control from './Components/Control';
import TaskList from './Components/TaskList';
import FooterStats from "./Components/FooterStats"
import Tips from "./Components/Tips"

import {useState,  useReducer } from 'react';

function App() {
 
  const init = [{
    id:1,
    content : "Thứ hai đi học",
    prioritize: "high"
  }]
  const [filter, setFilter] = useState("all"); 


  const reducer = (state,action) =>{
      switch(action.type){
        case "CREATE":
          return [
            ...state,
            action.item
          ];
        case "DELETE":
          const newState = state.filter(item=> item.id !== action.id)
          return newState;
        case "EDIT":
          const stateEdit = state.map(item=>item.id === action.item.id ? {...item, content: action.item.content } : item)
          return stateEdit
        default: 
          return state;
      }
  }
  const [state,dispatch] = useReducer(reducer , init);
  return (
    <>  
      <div className='container py-5'>
        <div className='row justify-content-center'>
          <div className='col-xl-8 col-lg-9 col-md-10'>
            <div className='card app-card p-4'>
              <Header></Header>
              <Input dispatch={dispatch}></Input>
              <Control status={filter} setFilter={setFilter}></Control>
              <TaskList tasks={state} dispatch={dispatch}></TaskList>
              <FooterStats></FooterStats>
            </div>
            <Tips></Tips>
          </div>
        </div>
      </div>

    </>
  );
}

export default App;
