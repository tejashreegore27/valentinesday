import './App.css'
import { useState } from 'react';
import Container1 from './Container1';
import Container2 from './Container2';
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const [answer, setAnswer] = useState(false);

  function handleYes(){
    setAnswer(true);
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/:name" element={
          <>
            {!answer && <Container1 handleYes={handleYes}/>}
            {answer && <Container2 />}
          </>
        }/>
      </Routes>
    </BrowserRouter>
  );

}

export default App
