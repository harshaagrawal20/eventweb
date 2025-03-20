import Image from "next/image"  
import Link from "next/link"  

const Footer: React.FC = () => {  
  return (  
    <footer className="border-t bg-gray-800 text-white">  
      <div className="wrapper flex flex-col sm:flex-row justify-between items-center gap-4 p-5 text-center">  
        <Link href="/">  
          <Image  
            src="/assets/images/logo.svg"  
            alt="Evently logo"  
            width={128}  
            height={38}  
            className="mb-3 sm:mb-0"  
          />  
        </Link>  

        <p className="text-sm">© 2025 Evently. All rights reserved.</p>  
      </div>  
    </footer>  
  )  
}  

export default Footer