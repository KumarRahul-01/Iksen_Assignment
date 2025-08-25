import { Link } from "react-router-dom";

export default function Header() {
  return (
    <>
      <div style={{ paddingLeft: "100px", paddingRight: "100px" }}>
        <header className="flex items-center justify-between px-8 py-4">
          <div className="text-2xl font-bold text-purple-600">SDLC</div>
          <nav className="flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-black">
              Home
            </Link>
            {/* <Link to="/products" className="text-gray-700 hover:text-black">
              All Products
            </Link> */}
            <Link to="#" className="text-gray-700 hover:text-black">
              About Us
            </Link>
            <Link to="#" className="text-gray-700 hover:text-black">
              Contact Us
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
            <Link to="/signin" className="text-black hover:text-gray-700">
              Log In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 text-purple-600 bg-purple-100 rounded-full hover:bg-purple-200"
            >
              Sign Up
            </Link>
          </div>
        </header>
      </div>
    </>
  );
}
