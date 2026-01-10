import "./Title.css"

/* 
  propiedades = {
    titulo: "Texto personalizado",
    subtitulo: "Un subtitulo simpático"
  }
  Usar destructuring para extraer las props
  const { titulo, subtitulo } = propiedades
*/

function Title(  { titulo, subtitulo }  ) {
  // Propiedades es un objeto que contiene las props

  return (
    <div className="main-title">
      <h1 className="title"> {titulo} </h1>
      <hr />

      {  
      
        subtitulo && (<h2 className="subtitle"> {subtitulo} </h2>)
          
      }

      <h2>Este es un subtitulo fijo</h2>

    </div>
  );
}


export default Title
