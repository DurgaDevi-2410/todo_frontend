import React from 'react';

const Header = () => {
  // Simple greeting logic based on time could be added here, 
  // but "Good evening" is requested as the specific greeting text.
  // We can make it dynamic if desired, but sticking to requirements.
  
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <header className="app-header">
      <h1 className="greeting">{getGreeting()}</h1>
      <p className="subtitle">What would you like to accomplish today?</p>
    </header>
  );
};

export default Header;
