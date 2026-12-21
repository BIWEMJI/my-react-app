//import { useQuery } from "@tanstack/react-query"
//import axios from "axios"
//import { useEffect, useState } from "react"

//const App = () =>{
  //const[temp, setTemp] = useState(0)
  //const{

  //} = useQuery({
    //queryKey: ["meteo"],

  //})



  //useEffect( () =>{
    //axios.
     //get('https://api.open-meteo.com/v1/forecast?latitude=6.1375&longitude=1.2123&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,weather_code&timezone=Africa%2FLome').then((response) =>{
       // const data = response.data
        //const _temp = data.current.temperature_2m
        //setTemp(_temp)
      //})

   
  //},[])
  //return(<>
  //<p>Température ressentie à Agoè : {temp}° c</p>
  //  </>
  //)
//}

//export default App

//import { useEffect, useState } from "react"
//import axios from 'axios'
//import { useQuery } from "@tanstack/react-query";


//const App = () => {

 // const {
  //  data,
   // isPending,
   // isError,
    //error,
    //refetch,
   // isLoading,
 // } = useQuery({
  //  queryKey: ["meteo"],

   // queryFn: async () => {
      //const response = await axios.get("https://api.open-meteo.com/v1/forecast?latitude=6.1375&longitude=1.2123&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Africa%2FLome")
     // console.log(response);
     // const data = response.data
     // const _temp = data.current.temperature_2m
      //return _temp
   // },
 // });

 // return <>
   // {
  //    isLoading
      //  ? (<p>chargement ...</p>)
       // : (<p>la temperateure a Lome est de  {data}° C</p>)
    //}

  //</>
//}

//export default App


/*const B =({name}) => {
  const count = useCounterStore ((state) => state.count)
  
  return <p>hello {name} : {count}</p>;
};
const A = ({name})=>{
  return <B name ={name}/>
}
const App = () => {
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const reset = useCounterStore((state) => state.reset);


  const name = 'Koffi'
  return (<div>
  <A name = {name}/>
  <button onClick={() => { increment() }}>ajouter 1</button>
</div>
 );
};*/




import{ useEffect,useState} from "react"
import axios from 'axios'
import { useQuery  } from "@tanstack/react-query";
import useCounterStore from "./store/counterStore";

const App = () => {
  const[search, setSearch] = useState("");
  const{ cart, addcart, removecart, clest} = useCounterStore();
  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isLoading,
    } = useQuery({
    queryKey: ["products"],

   queryFn: async () => {
      const response = await axios.get("https://dummyjson.com/products")
      return response.data.products;
    },
  });

   if(isLoading){
    return <p> chargement en cours</p>
    }

  if(isError){
    return <p> (error.message)</p>
  }
  const filteredProducts = data.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", minHeight: "100vh" }}>
      <header
        style={{
          width: "100%",
          padding: "20px",
          borderBottom: "1px solid #383636",
          backgroundColor: "#206588",
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          }}
          >
          <h1 style={{ margin: 0 }}>Mini shop</h1>
           <input
          type="text"
          placeholder="Rechercher un produit..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px 15px",
            fontSize: "1rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
            width: "280px",
          }}
        />
      </header>
       <main style={{ width: "100%", padding: "20px", boxSizing: "border-box" }}>
        {filteredProducts.length === 0 ? (
          <p>Aucun produit trouvé pour « {search} ».</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >
             {filteredProducts.map((product) => (
              <div
                key={product.id}
                style={{
                  border: "1px solid #ddd",
                  padding: "15px",
                  borderRadius: "8px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  backgroundColor: "#fff",
                }}
              >
                <div style={{ height: "160px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                  />
                </div>
                <div>
                  <h2 style={{ fontSize: "1.1rem", margin: "10px 0 5px 0" }}>{product.title}</h2>
                  <p style={{ fontWeight: "bold", margin: 0 }}>{product.price} $</p>
                  <button style={{background:"cyan", width:200,}}>ajouter</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};


export default App

