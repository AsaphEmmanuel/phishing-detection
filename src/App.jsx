import { BrowserRouter, Routes, Route } from 'react-router';
import { HomePage } from './pages/HomePage';
import { DetectionPage } from './pages/DetectionPage';
import { ChatbotPage } from './pages/ChatbotPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomePage />}></Route>
        <Route path='detection' element={<DetectionPage />}></Route>
        <Route path='chatbot' element={<ChatbotPage />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
