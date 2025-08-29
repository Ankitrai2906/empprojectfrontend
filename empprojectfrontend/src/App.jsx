import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Nav from './Components/Nav';
import EmployeesList from './Components/EmployeesList';
import AddEmployee  from "./Components/AddEmployee";
import {BrowserRouter,Routes,Route} from 'react-router-dom';


const App=()=>{
  return(
    <>
    <Nav/>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EmployeesList/>}/>
        <Route path="addEmployee" element={<AddEmployee/>}/>
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
