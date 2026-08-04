import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Test from "@/models/Test";

import {
  getTokenFromHeader,
  verifyToken,
} from "@/lib/auth";

export async function GET(request: Request) {
  try {
    await connectDB();

    const token = getTokenFromHeader(
      request.headers.get("authorization")
    );

    const user = verifyToken(token);

    const tests = await Test.find({
      userId: user.id,
    }).sort({
      testDate: -1,
    });

    return NextResponse.json(tests);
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

    const test = await Test.create({
      ...body,
      userId: user.id,
    });

    return NextResponse.json(test, {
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