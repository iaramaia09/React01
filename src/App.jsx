import Banner from "../components/Banner" 

const welcome = "quem ta lendo é gay"

function Number(){
  return(
    <>
    <h2>numero primarios buaaaaa</h2>
    </>
  )
} 

function Nome(props){
  return(
    <div>
        <h3>Boa noite {props.texto}!</h3>
    </div>
  )
}

function App() {
  return (
    <>
        <h1>{ welcome }</h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Totam, veritatis incidunt
           consequuntur ea a non placeat magnam reprehenderit, esse ab eveniet ex et earum
           praesentium. Consequuntur quasi ullam deleniti provident.</p>

           <Number />
          <br />
          <Nome texto="beta" />
       
          <Banner site="hello" />

    </>
  )
}

export default App
