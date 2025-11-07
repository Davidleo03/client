// routes/AppRoutes.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Products from '../components/Products';
import Ventas from '../components/Ventas';
import Layout from '../components/Layout';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/productos" replace />} />
        <Route path="productos" element={<Products />} />
        <Route path="ventas" element={<Ventas />} />
        <Route path="*" element={<div>Página no encontrada</div>} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;