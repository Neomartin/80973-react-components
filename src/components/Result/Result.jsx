import './Result.css';


function Result({ counter }) {

  console.log("Renderizando el componente Result");

  return (
    <div className="resultWrapper">
      <h2>Resultado:</h2>
      <div className="resultContent">
        { counter }
      </div>
    </div>
  )

}

export default Result;
