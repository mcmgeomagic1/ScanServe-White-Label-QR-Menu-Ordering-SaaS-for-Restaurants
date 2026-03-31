import { adminDb } from "../firebase/firebaseAdmin";
import { Restaurant } from "@/models/restaurant";

export async function createRestaurant(
  data: Omit<Restaurant, "id" | "createdAt" | "isActive">
) {
  console.log("=== createRestaurant START ===");

  if (!data.name) throw new Error("Restaurant name is required");
  if (!data.ownerId) throw new Error("Owner ID is required");

  const newRestaurant: Omit<Restaurant, "id"> = {
    ...data,
    createdAt: Date.now(),
    isActive: true,
  };

  try {
    const docRef = await adminDb.collection("restaurants").add(newRestaurant);

    console.log("✅ Created with ID:", docRef.id);

    return {
      id: docRef.id,
      ...newRestaurant,
    };
  } catch (error) {
    console.error("❌ Firestore error:", error);
    throw error;
  }
}

export async function getRestaurants(): Promise<Restaurant[]> {
  try {
    const snapshot = await adminDb.collection("restaurants").get();

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Restaurant, "id">),
    }));
  } catch (error) {
    console.error("❌ Fetch error:", error);
    throw error;
  }
}