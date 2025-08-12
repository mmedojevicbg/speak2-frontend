import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Chat from './Chat';
import './App.css';

function Home() {
  return (
    <div>
      <h1>Home</h1>
      <p>Welcome to Speak2!</p>
      <Link to="/chat">Go to Chat</Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
