import { Link } from "@tanstack/react-router";

import { Button } from "../components/ui/button";

import Footer from "./Footer";

function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-500 to-red-600 text-white flex flex-col items-center justify-center">
      <header className="flex flex-col items-center">
        <h1 className="text-5xl font-bold mt-4">Welcome to Pizza Delight</h1>
        <p className="mt-2 text-lg">The best pizza in town!</p>
        <div className="mt-4">
          <Button
            asChild
            className="bg-white text-red-500 hover:bg-red-500 hover:text-white transition-all"
          >
            <Link to="/menu">View Menu</Link>
          </Button>
        </div>
      </header>
      <Footer />
    </div>
  );
}

export default HomePage;
