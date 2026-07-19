import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AssessmentForm from "./components/AssessmentForm";

function App() {
  const [showForm, setShowForm] = useState(false);

  const handleStart = () => {
    setShowForm(true);

    setTimeout(() => {
      document
        .querySelector(".form-container")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div>
      <Navbar />

     <Hero
  onStart={handleStart}
  showForm={showForm}
/>

      {showForm && <AssessmentForm />}
    </div>
  );
}

export default App;