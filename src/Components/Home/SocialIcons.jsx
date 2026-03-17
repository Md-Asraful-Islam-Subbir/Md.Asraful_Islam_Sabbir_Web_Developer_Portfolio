import { FaInstagram, FaGithub, FaDribbble, FaLinkedin } from "react-icons/fa";

const SocialIcons = () => {
    return (
        <div className="hidden lg:flex flex-col items-center gap-6 
                        fixed left-6 top-1/2 -translate-y-1/2 z-10">

            {/* Instagram */}
            <a 
                href="https://www.instagram.com/sabbir.quantum/" 
                target="_blank" 
                rel="noreferrer"
            >
                <FaInstagram className="text-gray-500 hover:text-pink-500 hover:scale-110 transition duration-300 text-2xl lg:text-3xl" />
            </a>

            {/* GitHub */}
            <a 
                href="https://github.com/Md-Asraful-Islam-Subbir" 
                target="_blank" 
                rel="noreferrer"
            >
                <FaGithub className="text-gray-500 hover:text-black hover:scale-110 transition duration-300 text-2xl lg:text-3xl" />
            </a>

            {/* Dribbble */}
            <a 
                href="#" 
                target="_blank" 
                rel="noreferrer"
            >
                <FaDribbble className="text-gray-500 hover:text-pink-400 hover:scale-110 transition duration-300 text-2xl lg:text-3xl" />
            </a>

            {/* LinkedIn */}
            <a 
                href="https://www.linkedin.com/in/md-asraful-islam-sabbir/" 
                target="_blank" 
                rel="noreferrer"
            >
                <FaLinkedin className="text-gray-500 hover:text-blue-600 hover:scale-110 transition duration-300 text-2xl lg:text-3xl" />
            </a>

            {/* Line */}
            <div className="w-px h-16 bg-gray-400"></div>
        </div>
    );
};

export default SocialIcons;