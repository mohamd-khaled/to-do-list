import './App.css';
import ToDoList from './Component/ToDoList';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { toDosContext } from './Context/ToDosContext.js';
import {useState} from 'react';
import SnackBar from './Component/SnackBar.js';
import { ToastContext } from './Context/ToastContext.js';

const toDos = []


const theme = createTheme({
  typography: {
    fontFamily: [
      "Alex"
    ],
  },
  palette:{
  primary:{
    main: "#dd2c00",
  }
  }
});

function App() {
  const [toDoList, setToDoList] = useState(toDos);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");



  function showHideToast(message){
    setOpen(true);
    setMessage(message);
    setTimeout(()=> setOpen(false), 2000)
  }
  return (
    <ThemeProvider theme={theme}>
      <ToastContext.Provider value={{showHideToast: showHideToast}}>
        <div className="App" style={{display: "flex", justifyContent:"center", alignItems:"center", height: "100vh", backgroundColor:"#191b1f", direction: "rtl"}}>
          <toDosContext.Provider value={{toDoList, setToDoList}}>
            <ToDoList />
            <SnackBar open={open} message={message}/>
          </toDosContext.Provider>
        </div>
      </ToastContext.Provider>
    </ThemeProvider>
  );
}

export default App;
