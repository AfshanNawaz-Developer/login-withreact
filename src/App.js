import React from "react";

function App (){
  const isLoggedIn = true;
  return(
    <div className="message">
      {isLoggedIn ? "Welcome back!" : "Please log in"}

    </div>
  

  );
}
export default App;