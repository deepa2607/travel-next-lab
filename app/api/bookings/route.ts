import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const booking = await request.json();

    console.log("New Booking Received:");
    console.log(booking);

    return NextResponse.json(
      {
        success: true,
        message: "Booking received successfully!",
        booking: booking,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid booking data.",
      },
      { status: 400 }
    );
  }
}