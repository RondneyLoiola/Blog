import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto md:px-4 ">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl relative left-1 font-bold">
            SocialHub
          </Link>

          {/*Menu Desktop */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="hover:text-blue-200 transition">
              Home
            </Link>

            {user ? (
              <>
                <Link to="/criar-post" className="hover:text-blue-200 transition">
                  Novo Post
                </Link>
                <Link to="/meus-posts" className="hover:text-blue-200 transition">
                  Meus Posts
                </Link>
                <span className="text-blue-200">Olá, {user.nome}!</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition"
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hover:text-blue-200 transition"
                >
                  Login
                </Link>
                <Link
                  to="/registrar"
                  className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded transition"
                >
                  Registrar
                </Link>
              </>
            )}
          </div>
          {/*Menu Mobile */}
          <div className='md:hidden flex items-center'>
            <button
              type='button'
              className='"text-gray-400 text-xl p-2 relative right-1 cursor-pointer'
              onClick={toggleMenu}
            >
              {isOpen ? 'X' : '☰'}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className='md:hidden py-2 flex flex-col gap-5 text-xl bg-blue-900 items-center mt-4'>
            <Link to="/" className="hover:text-blue-200  text-center transition">
              Home
            </Link>
            {user ? (
              <>
                <Link to="/criar-post" className="hover:text-blue-200 p-2 text-centertransition">
                  Novo Post
                </Link>
                <Link to="/meus-posts" className="hover:text-blue-200 p-2 text-center transition">
                  Meus Posts
                </Link>
                <span className="text-blue-200">Olá, {user.nome}!</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2  rounded transition"
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hover:text-blue-200 transition"
                >
                  Login
                </Link>
                <Link
                  to="/registrar"
                  className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded transition"
                >
                  Registrar
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;