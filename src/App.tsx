import React, { useState } from 'react';
import { MainLayout } from './components/layout/MainLayout';
import { TaskList } from './components/tasks/TaskList';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

function App() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | undefined>();

  return (
    <>
      <MainLayout
        onSelectCategory={setSelectedCategoryId}
        selectedCategoryId={selectedCategoryId}
      >
        <TaskList selectedCategoryId={selectedCategoryId} />
      </MainLayout>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
}

export default App;
