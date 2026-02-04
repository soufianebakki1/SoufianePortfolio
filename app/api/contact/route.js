import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    let name, email, message;

    // Check Content-Type to determine how to parse the request
    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      // Handle JSON data
      const body = await req.json();
      name = body.name;
      email = body.email;
      message = body.message;
    } else if (contentType.includes("multipart/form-data") || contentType.includes("application/x-www-form-urlencoded")) {
      // Handle FormData
      const formData = await req.formData();
      name = formData.get("name");
      email = formData.get("email");
      message = formData.get("message");
    } else {
      return NextResponse.json(
        { message: "Unsupported content type" },
        { status: 415 }
      );
    }

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const query = `
      INSERT INTO contacts (name, email, message)
      VALUES (?, ?, ?)
    `;

    await pool.execute(query, [name, email, message]);

    return NextResponse.json({ message: "Saved successfully" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}