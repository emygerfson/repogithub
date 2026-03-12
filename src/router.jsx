import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Main from './Page/Main';
import Repositorio from './Page/Repositorio';

export default function Rotas() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Main />} />
        <Route path='/repositorio/:repositorio' element={<Repositorio />} />
      </Routes>
    </BrowserRouter>
  );
}


