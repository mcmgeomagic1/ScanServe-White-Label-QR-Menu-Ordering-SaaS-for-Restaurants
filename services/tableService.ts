import { db } from "../firebase/firebase.config";
import {
  collection,
  addDoc,
  getDocs,
} from "firebase/firestore";
import { Table } from "@/models/table";

function generateQRCode(restaurantId: string, tableNumber: number) {
  return `${restaurantId}_table_${tableNumber}`;
}

export async function createTable(data: Omit<Table, "id" | "qrCode">) {
  if (!data.restaurantId) throw new Error("restaurantId required");
  if (!data.name) throw new Error("Table name required");

  const qrCode = generateQRCode(data.restaurantId, data.number);

  const tablesRef = collection(
    db,
    "restaurants",
    data.restaurantId,
    "tables"
  );

  const docRef = await addDoc(tablesRef, {
    ...data,
    qrCode,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    isActive: true,
  });

  return {
    id: docRef.id,
    ...data,
    qrCode,
  };
}

export async function getTables(restaurantId: string) {
  const tablesRef = collection(
    db,
    "restaurants",
    restaurantId,
    "tables"
  );

  const snapshot = await getDocs(tablesRef);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}