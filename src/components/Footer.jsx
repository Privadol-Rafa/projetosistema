import{FaFacebook} from "react-icons/fa"
import{FaInstagram} from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="bg-gray-600 text-white p-6 flex flex-col items-center justify-center space-y-4">
      <h3>&copy; 2025 - todos os direitos reservados</h3>
      <div className="flex gap-3 ">
        <a href="">
        <FaFacebook className="w-10 h-10 hover:text-blue-400"/>
      </a>
      <a>
        <FaInstagram className="w-10 h-10 hover:text-pink-400"/>
      </a>
      
      </div>
      

    </footer>
  )
}

export default Footer