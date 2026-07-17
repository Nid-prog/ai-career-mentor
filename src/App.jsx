import "./App.css";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AssessmentForm from "./components/AssessmentForm";

function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="App">
      <Navbar />

      <Hero onStart={() => setShowForm(true)} />

      {showForm && <AssessmentForm />}
    </div>
  );
}

export default App;