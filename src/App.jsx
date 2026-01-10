import { useState } from "react";
import Title from "./components/Title/Title"
import Result from "./components/Result/Result";

function App() {
  // Aquí va el contenido de tu componente App
  // Toda la lógica y el JSX que desees renderizar

  const [ contador, setContador] = useState(100); // Estado para el contador
  const [ texto, setTexto ] = useState("") // [valor, funciónActualizadora ]
  

  console.log("Renderizando el componente App");
  
  /* 
    const countState = useState(110); // Inicializa el estado con 110 y me devuelve un array de dos posiciones

   const contador = countState[0]; // Valor actual del estado
   const setContador = countState[1]; // Función para actualizar el estado 
  */

  function incrementarContador() {

    setContador( contador + 1 );

  }
  


  // Pero asegúrate de retornar algún JSX
  return (
    <>
      <h2>
        <i>"{texto}"</i>
      </h2>

      <input  type="text" 
              onInput={ (evento) => setTexto(evento.target.value) }
              />

      <Result counter={contador} />

      <Title
        titulo="Texto personalizado"
        subtitulo="Un subtitulo simpático 🤣"
      />
      <h2>Subtítulo de algo que voy escribir</h2>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>

      <h3 style={{ backgroundColor: "crimson" }}>NUMERO CUENTA: {contador}</h3>

      <button id="test" onClick={incrementarContador}>
        Incrementar
      </button>

      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellat
        dolorum nostrum unde eligendi necessitatibus possimus illo ducimus
        ratione! Temporibus ea, alias dolores iste quis deleniti velit nesciunt
        incidunt in sequi tempora quam delectus obcaecati esse nostrum sit quo
        minima commodi soluta! Hic, voluptates. Qui ea facilis illo modi itaque
        quasi sequi quaerat, voluptas voluptatem eveniet quisquam architecto
        quibusdam neque temporibus tenetur recusandae placeat totam sit, soluta
        expedita nam? Animi distinctio obcaecati modi qui consectetur ut cum
        nemo placeat magnam ipsam nesciunt ipsum error unde saepe dicta quasi,
        architecto aliquam aliquid quas quidem consequuntur. Aliquam porro
        corrupti amet cumque saepe vel eaque nisi, at quis facilis cum culpa
        ratione quos consequatur temporibus perspiciatis reprehenderit atque
        rerum. Consequatur eius vel voluptatibus quasi assumenda porro? Eos enim
        animi laboriosam veniam doloremque rem ipsam quod, perspiciatis
        doloribus aspernatur eum placeat cupiditate nostrum sequi ullam natus
        repellat unde autem. Itaque delectus velit expedita sit impedit,
        temporibus autem perspiciatis! Exercitationem officia pariatur, odio
        necessitatibus rem aliquam sint. Ratione accusantium earum iste!
        Architecto odit officia, autem magni quis nesciunt at possimus tempora
        excepturi officiis vel deleniti quae id sapiente, accusamus esse
        consequuntur quas delectus reprehenderit assumenda? Nam ab ipsum iste
        doloremque alias modi sed accusamus, ipsa libero.
      </p>

      <Title titulo="Segundo título" />

      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum,
        nostrum dolor! Totam explicabo odio vitae quis, quam, commodi
        perspiciatis cupiditate vero, laudantium nam quibusdam. Dignissimos illo
        error amet alias aliquam.
      </p>

      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero dolorem
        sint unde debitis sunt dolorum deserunt tempora nulla voluptate. Eum,
        minima. Nemo debitis modi autem hic animi ipsum doloremque maxime,
        aspernatur id! Ab deleniti dolores eligendi quo consequuntur possimus,
        ex molestiae commodi! Itaque pariatur repellendus unde magnam qui rem
        autem eligendi dicta quisquam aliquid, perspiciatis dignissimos
        obcaecati officiis cum, repellat ducimus officia repudiandae dolorem
        facilis, eveniet placeat. Consectetur quae tempore repellendus ullam
        deserunt voluptatum nulla autem blanditiis doloremque ipsa. Enim sed
        earum odio qui? Nam doloremque delectus sit provident sunt? Tempore
        saepe suscipit praesentium officia commodi error nulla eum cupiditate?
      </p>

      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempore velit
        nesciunt laborum consequatur explicabo numquam, assumenda sapiente
        officiis praesentium pariatur delectus incidunt rerum nihil id debitis
        repellendus enim, officia odio? A voluptas laborum, nihil voluptate
        error deserunt, harum quod earum maxime minima sequi, illum ipsam
        aliquam sed iusto ipsum laboriosam autem omnis cupiditate deleniti vitae
        maiores? Neque recusandae optio sapiente. Consequatur doloribus quidem
        repellendus iure. Unde non necessitatibus quam nulla harum ducimus,
        praesentium delectus ab numquam quae, quaerat possimus pariatur
        consequuntur eveniet repudiandae. Sequi itaque earum natus molestiae
        esse eum quis quae. Sequi laborum eaque debitis, eos dolorum nostrum
        quaerat quisquam numquam saepe dolor earum alias autem aspernatur magni
        officiis porro, cum unde aliquid, a doloribus quia assumenda consectetur
        iure fuga. Dolorum sequi vitae, voluptatum nemo cumque molestiae, beatae
        et maxime possimus consectetur tempore error nihil! Vitae fugiat
        voluptas repudiandae facilis blanditiis deserunt placeat officia
        assumenda provident, molestias laboriosam magnam quis voluptate minima
        consequuntur quidem repellat molestiae perferendis quisquam accusantium
        nulla illo cumque! Ducimus possimus doloribus maxime quasi ad, cumque
        eum cum itaque enim alias nam error quidem ab omnis, eius quis
        blanditiis impedit. Cupiditate dolorum ipsa, illum, nobis incidunt quod
        sapiente laboriosam facilis velit necessitatibus architecto
        voluptatibus, accusantium id.
      </p>

      <Title
        titulo="Tercer título"
        subtitulo="Información agregada al titulo"
      />
    </>
  );

}


export default App
