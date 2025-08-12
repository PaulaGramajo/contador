import Bienvenidos from "./components/Bienvenidos";
import TeoriaComponentes from "./components/TeoriaComponentes";
import Contador from "./components/Contador";

function App() {

  //aquí agrego logica de un componente
  const modulo = 2

  return (
    <main className="container my-5" >
      <h1>Hola mundo</h1>
      <Bienvenidos></Bienvenidos>
      <TeoriaComponentes comision = 'Web 13' modulo={modulo}/>
      <Contador/>
    </main>
  );
}

export default App;
