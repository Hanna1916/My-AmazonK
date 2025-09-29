<<<<<<< HEAD
import './App.css';
import {useContext,useEffect} from 'react'
import Routing from './Router.jsx'
import {DataContext} from './Components/DataProvider/DataProvider'
import {Type} from './Utility/action.type'
import {auth} from './Utility/Firebase'


function App() {
const [{user},dispatch] = useContext(DataContext)

useEffect(()=>{
  auth.onAuthStateChanged((authUser)=>{
    if(authUser){
      // console.log(authUser)
      dispatch({
        type: Type.SET_USER,
        user: authUser
      })
    }else{
      dispatch({
        type: Type.SET_USER,
        user: null
      })
    }
     }) 



},[])

 return (
   <Routing/>
    );
}

export default App;




=======
import { BrowserRouter as Router } from "react-router-dom";
import Routing from "./Router";

function App() {
  return (
    <Router>
      <Routing />
    </Router>
  );
}

export default App;
>>>>>>> b6c48a7cbe4b68e867afe123d393e75568feb8ac
