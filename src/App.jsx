import { useEffect, useState } from 'react'
import './App.css'
import EditorLayout from './layout/EditorLayout'

function App() {
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    document.addEventListener('contextmenu', handleContextMenu);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, []);
  
  return (
    <>
      <div>
        <EditorLayout />
      </div>
    </>
  )
}

export default App
