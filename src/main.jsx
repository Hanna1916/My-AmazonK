<<<<<<< HEAD
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {DataProvider} from './Components/DataProvider/DataProvider'
import {initialState,reducer} from './Utility/reducer'
createRoot(document.getElementById('root')).render(
  <StrictMode>
=======
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import DataProvider from "./Componenets/DataProvider/DataProvider.jsx";
import { reducer, initialState } from "./Utility/reducer.jsx"; 

// Create root correctly
const root = createRoot(document.getElementById("root"));

root.render(
>>>>>>> b6c48a7cbe4b68e867afe123d393e75568feb8ac

    <DataProvider reducer={reducer} initialState={initialState}>
      <App />
    </DataProvider>
<<<<<<< HEAD
   
  </StrictMode>,
)
=======

);
>>>>>>> b6c48a7cbe4b68e867afe123d393e75568feb8ac
