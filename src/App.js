
import './App.css';

function WhoAmI({name, surname, link}) {
  return (
    <div>
      <h1>My name is {name()}, surname - {surname}</h1>
      <a href={link}>My profile</a>
    </div>
  )
}

export default function App() {
  return (
    <div className="App">
    <WhoAmI name= {()=> {return "John"}} surname="Smith" link="instagram.com"/>
    <WhoAmI name= {()=> {return "Josh"}} surname="Black" link="instagram.com"/>
    <WhoAmI name= {()=> {return "Bohn"}} surname="Doll" link="instagram.com"/>
    </div>
  );
}


