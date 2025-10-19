

export default async function CarPage({ params }) {
  const { id } = params;

  const res = await fetch(`http://localhost:3000/${id}.json`, { 
    cache: "force-cache",
  })

  console.log(res)

  if (!res.ok) { 
    return (
    <>
        <h1>Noob {id}</h1>
        
        
      
    </>
  ) 
  }
  else { 

    const car = await res.json();
    return (
    <>
        <h1>My car {car.id}</h1>
        <img src={car.image}></img>
      
    </>
  );
  }



  
}

