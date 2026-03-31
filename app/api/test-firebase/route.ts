import { NextResponse } from "next/server";
import { db } from "../../../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";

export async function GET() {
  try {
    // Try to access Firestore
    const snapshot = await getDocs(collection(db, "test"));
    
    return NextResponse.json({
      success: true,
      message: "Firebase connection successful",
      projectId: db?.app?.options?.projectId,
      collectionExists: true
    });
  } catch (error) {
    console.error("Firebase test failed:", error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : String(error),
      projectId: db?.app?.options?.projectId
    }, { status: 500 });
  }
}