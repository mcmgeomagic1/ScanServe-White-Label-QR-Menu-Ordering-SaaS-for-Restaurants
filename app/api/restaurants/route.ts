import { NextRequest, NextResponse } from "next/server";
import { createRestaurant, getRestaurants } from "@/services/restaurantService";

export async function POST(req: NextRequest) {
  console.log("=== POST /api/restaurants START ===");
  
  try {
    const body = await req.json();
    console.log("Request body:", JSON.stringify(body, null, 2));

    const restaurant = await createRestaurant({
      name: body.name,
      ownerId: body.ownerId,
      address: body.address,
      theme: body.theme,
    });

    console.log("✅ Restaurant created successfully:", restaurant);
    console.log("=== POST /api/restaurants END ===");
    
    return NextResponse.json(restaurant, { status: 201 });
  } catch (error: unknown) {
    console.error("❌ Error in POST route:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    
    // Log the full error details
    if (error instanceof Error && error.stack) {
      console.error("Error stack:", error.stack);
    }

    return NextResponse.json(
      { error: message, details: error instanceof Error ? error.message : String(error) },
      { status: 400 }
    );
  }
}

export async function GET() {
  console.log("=== GET /api/restaurants START ===");
  
  try {
    const restaurants = await getRestaurants();
    console.log(`✅ Returning ${restaurants.length} restaurants`);
    console.log("=== GET /api/restaurants END ===");
    return NextResponse.json(restaurants);
  } catch (error) {
    console.error("❌ Error in GET route:", error);
    return NextResponse.json(
      { error: "Failed to fetch restaurants", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}