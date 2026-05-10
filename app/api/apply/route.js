import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Application from "@/lib/models/Application";

export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();

    // Basic validation
    const required = ["fullName", "phone", "email", "college", "internship"];
    for (const field of required) {
      if (!body[field] || body[field].trim() === "") {
        return NextResponse.json(
          { success: false, message: `${field} is required` },
          { status: 400 }
        );
      }
    }

    const application = await Application.create(body);

    return NextResponse.json(
      {
        success: true,
        message: "Application submitted successfully!",
        data: { id: application._id },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Application submission error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
