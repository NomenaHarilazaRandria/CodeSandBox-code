# CodeSandBox-code
Created with CodeSandbox

👉*utilisation de props*

function Profil(props){
  return <p>Je m'appelle {props.prenom} et j'ai {props.age}.</p>;
}
export default function App(){
  return (
    <div>
    <Profil prenom="Nomena" age={25}/>
    <Profil prenom = "Alex" age ={15}/>
    </div>
  );
}

👉*si code plus propre et facile à lire :*

function Profil({prenom,age}){
  return <p>Je m'appelle {prenom} et j'ai {age}.</p>;
}
export default function App(){
  return (
    <div>
    <Profil prenom="Nomena" age={25}/>
    <Profil prenom = "Alex" age ={15}/>
    </div>
  );
}
