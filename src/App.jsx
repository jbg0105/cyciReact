// import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Main from './page/Main.jsx';
import Calc from './page/Calc.jsx';
import Dark from './page/Dark.jsx';
import StudentInfo from './page/StudentInfo.jsx';
import Axios1 from './page/axios/Axios보내기.jsx';

import './App.css';



function App() {
  // const [count, setCount] = useState(0)
  // useState는 리액트에서 상태 관리를 위해 사용하는 훅(Hook)입니다.
  // useState가 없어야 Main과 Calc 컴포넌트가 제대로 작동합니다.


  return (
    <>
      <BrowserRouter>

        <Routes>

          <Route path={"/"} element={<Main />}></Route>

          <Route path={"/calc"} element={<Calc />}></Route>

          <Route path={"/dark"} element={<Dark />}></Route>

          <Route path={"/studentinfo"} element={<StudentInfo />}></Route>

          <Route path={"/axios1"} element={<Axios1 />}></Route>
        </Routes>

      </BrowserRouter>

    </>
  )
}

export default App
