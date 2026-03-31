"use client";
import { Restaurant } from "@/models/restaurant";
import { useEffect, useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/firebase/firebase";

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState<string>("")
  const [owner, setOwner] = useState<string>("")

  const addHandler = async ()=> {
    await addDoc(collection(db, "restaurants"), {
      name: name,
      owner: owner
    })
  }


  async function fetchRestaurants() {
    try {
      setError(null);
      const res = await fetch("/api/restaurants");
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data: Restaurant[] = await res.json();
      setRestaurants(data);
    } catch (err) {
      console.error("Error fetching restaurants:", err);
      setError("Failed to fetch restaurants");
    }
  }

  async function createRestaurant() {
    setLoading(true);
    setError(null);
    
    try {
      const res = await fetch("/api/restaurants", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "Restaurant " + (restaurants.length + 1),
          ownerId: "temp_owner",
          address: {
            city: "Luanda",
            country: "Angola",
          },
          theme: {
            primaryColor: "#000",
            font: "Inter",
          },
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || `HTTP error! status: ${res.status}`);
      }

      const newRestaurant = await res.json();
      console.log("Created restaurant:", newRestaurant);
      
      // Refresh the list
      await fetchRestaurants();
    } catch (err) {
      console.error("Error creating restaurant:", err);
      setError(err instanceof Error ? err.message : "Failed to create restaurant");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    //fetchRestaurants();
  }, []);


  return (
    <div style={{ padding: 20 }}>
      <h1>Restaurants</h1>

      {error && (
        <div style={{ color: "red", marginBottom: 10 }}>
          Error: {error}
        </div>
      )}

      <button onClick={createRestaurant} disabled={loading}>
        {loading ? "Creating..." : "Create Restaurant"}
      </button>
      <br/><br/><br/><br/><br/>

      <form>
        <input onChange={(e)=> setName(e.target.value)} type="text" placeholder="name"/> <br/><br/>
        <input onChange={(e)=> setOwner(e.target.value)} type="test" placeholder="owner"/>
      </form>
       <br/><br/>
      <button onClick={addHandler}> create new </button>
       <br/><br/> <br/><br/> <br/><br/> <br/><br/>
      <ul>
        {/*restaurants.map((r) => (
          <li key={r.id}>
            {r.name} - {r.address?.city}
          </li>
        ))*/}
      </ul>
    </div>
  );
}