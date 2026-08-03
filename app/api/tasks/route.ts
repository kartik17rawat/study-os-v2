import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Task from "@/models/Task";
import { getTokenFromHeader, verifyToken } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    await connectDB();

    const token = getTokenFromHeader(
      request.headers.get("authorization")
    );

    const user = verifyToken(token);

    const tasks = await Task.find({
      userId: user.id,
    }).sort({
      createdAt: -1,
    });

    return NextResponse.json(tasks);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Unauthorized",
      },
      {
        status: 401,
      }
    );
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();

    const token = getTokenFromHeader(
      request.headers.get("authorization")
    );

    const user = verifyToken(token);

    const body = await request.json();

    const task = await Task.create({
      ...body,
      userId: user.id,
    });

    return NextResponse.json(task, {
      status: 201,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Unauthorized",
      },
      {
        status: 401,
      }
    );
  }
}