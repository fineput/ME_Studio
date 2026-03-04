import {Routes, Route, Navigate} from 'react-router-dom';
import './App.css'
import SignUp from "./features/auth/SignUp/SignUp.jsx";
import SignIn from './features/auth/SignIn/SignIn.jsx';

function App() {
  return (
      <Routes>
        <Route path='/registration' element={<SignUp />}/>
        <Route path='/login' element={<SignIn />}/>
        <Route path='/' element={<SignUp />}/>
      </Routes>
  )
}

export default App
