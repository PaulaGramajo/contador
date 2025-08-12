import Bienvenidos from "./components/Bienvenidos";
import TeoriaComponentes from "./components/TeoriaComponentes";

function App() {
  return (
    <main className="container my-5" >
      <h1>Hola mundo</h1>
      <Bienvenidos></Bienvenidos>
      <TeoriaComponentes comision = 'Web 13'/>
    </main>
  );
}

export default App;
