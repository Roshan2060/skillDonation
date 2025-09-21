import React from "react";
import Navbar from "./components/Navbar";
import AppRouter from "./routes/AppRouter";   // handles all pages
import Footer from "./components/Footer";     

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <AppRouter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
