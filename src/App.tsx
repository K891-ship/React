// import Titulo from "./Titulo"; 

import Card from "./components/Card";
import NuevoComponente from "./components/Nuevocomponente";

function App() {
  return (
  <>
    {/* <Titulo/> */}
    <NuevoComponente mensaje="Hola desde el nuevo componente!" />
    <Card body ={"hola mundo"}/>
  </>
  )

}


export default App;
