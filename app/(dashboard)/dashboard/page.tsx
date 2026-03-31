'use client';

import { db } from "../../../firebase/firebase.config";
import { collection, addDoc } from "firebase/firestore";



export default function DashboardPage() {

  const  createRestaurant = async () => {
  await addDoc(collection(db, "restaurants"), {
    name: "Mario Grill",
    subscriptionStatus: "active",
    createdAt: new Date()
  });

  alert("Restaurant created!");
}

  return (
    <div>
      <h1>Dashboard Overview</h1>
      <button onClick={createRestaurant}>
        Create Restaurant
      </button>
    </div>
  );
}

