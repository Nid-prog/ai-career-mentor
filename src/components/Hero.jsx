function Hero({ onStart, showForm }) {
  return (
    <div className="hero">
      <h1>Discover Your Dream Career</h1>

      <p>
        Get AI-powered career guidance based on your education,
        skills, and interests.
      </p>

      {!showForm && (
        <button onClick={onStart}>
          Start Career Assessment
        </button>
      )}
    </div>
  );
}

export default Hero;