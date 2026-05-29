import {useState,useEffect} from "react"
import {FiMenu,FiX} from "react-icons/fi"
import {FaGithub,FaLinkedin} from "react-icons/fa"
import "./Navbar.css"

function Navbar(){
  const [isOpen,setIsOpen]=useState<boolean>(false)
  const [isScrolled,setIsScrolled]=useState<boolean>(false)

  useEffect(()=>{
    const handleScroll=()=>{
      setIsScrolled(window.scrollY>50)
    }

    window.addEventListener("scroll",handleScroll)

    return()=>{
      window.removeEventListener("scroll",handleScroll)
    }
  },[])

  const menuItems=[
    {id:"about",label:"About"},
    {id:"skills",label:"Skills"},
    {id:"work",label:"Projects"},
    {id:"education",label:"Education"},
    {id:"contact",label:"Contact"}
  ]

  const scrollToSection=(id:string)=>{
    setIsOpen(false)

    const section=document.getElementById(id)

    if(section){
      section.scrollIntoView({behavior:"smooth"})
    }
  }

  return(
    <nav className={`navbar ${isScrolled?"navbar-scroll":""}`}>
      <div className="navbar-container">

        <div className="logo">
          {"<"}Satyam{"/"}Rajput{">"}
        </div>

        <ul className="nav-links">
          {menuItems.map((item)=>(
            <li key={item.id}>
              <button onClick={()=>scrollToSection(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="social-links">
          <a href="https://github.com/Satyam8409" target="_blank">
            <FaGithub size={22}/>
          </a>

          <a href="https://www.linkedin.com/in/satyam-singh8409/" target="_blank">
            <FaLinkedin size={22}/>
          </a>
        </div>

        <div className="mobile-menu">
          {isOpen
            ? <FiX size={28} onClick={()=>setIsOpen(false)}/>
            : <FiMenu size={28} onClick={()=>setIsOpen(true)}/>
          }
        </div>

      </div>

      {isOpen && (
        <div className="mobile-nav">
          {menuItems.map((item)=>(
            <button
              key={item.id}
              onClick={()=>scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar