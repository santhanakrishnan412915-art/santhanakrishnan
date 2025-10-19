import Home from "./components/Home";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import "./components/home.css";
import ChatBot from "./ChatBot";

function NavBar(){
   
   const scrollTo=(id)=>{
          const element=document.getElementById(id).scrollIntoView({'behavior':'smooth'});
          
   };
   return(
      <div>
         <nav className="nav">
            <button onClick={()=>{scrollTo("home")}}>Home</button>
            <button onClick={()=>{scrollTo("projects")}}>Projects</button>
            <button onClick={()=>{scrollTo("skills")}}>Skills</button>
            <button onClick={()=>{scrollTo("contact")}}>Contact</button>
         </nav>
          <div style={{ position: "fixed", bottom: "20px", right: "20px" }}>
        <ChatBot />
      </div>
      </div>         
   )
}

function App(){
   return(
      <div>
         <NavBar/>
         <Home/>
         <Projects/>
         <Skills/>
         <Contact/>
      </div>
   )
}

export default App;
