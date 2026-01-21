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
