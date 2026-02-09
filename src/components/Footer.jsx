import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
        <div>
          <h4 className="text-xl font-bold mb-4">Explore</h4>
          <ul>
            <li className="mb-2">
              <Link to="/" className="hover:underline text-gray-300">
                Home
              </Link>
            </li>
            <li className="mb-2">
              <Link to="/news" className="hover:underline text-gray-300">
                Latest AI News
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-4">Legal</h4>
          <ul>
            <li className="mb-2">
              <Link to="/privacy-policy" className="hover:underline text-gray-300">
                Privacy Policy
              </Link>
            </li>
            <li className="mb-2">
              <Link to="/disclaimer" className="hover:underline text-gray-300">
                Disclaimer
              </Link>
            </li>
            <li className="mb-2">
              <Link to="/terms-and-conditions" className="hover:underline text-gray-300">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>

        <div>
           <h4 className="text-xl font-bold mb-4">Connect</h4>
           <ul>
             <li className="mb-2">
               <a href="mailto:support@ai-news.com" className="hover:underline text-gray-300">
                 Contact Us
               </a>
             </li>
           </ul>
        </div>

        <div className="text-center md:text-right flex flex-col items-center md:items-end">
          <Link to='/'>
            <h3 className="text-2xl font-bold mb-4 text-blue-500">AI News</h3>
          </Link>
          <p className="text-gray-500">© {new Date().getFullYear()} AI News. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
