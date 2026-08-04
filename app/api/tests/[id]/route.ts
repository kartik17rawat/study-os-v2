import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Test from "@/models/Test";

import {
  getTokenFromHeader,
  verifyToken,
} from "@/lib/auth";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

export async function PUT(
  request: Request,
  { params }: Params
) {
  try {
    await connectDB();

    const token = getTokenFromHeader(
      request.headers.get("authorization")
    );

    const user = verifyToken(token);

    const { id } = await params;

    const body = await request.json();

    const test = await Test.findOneAndUpdate(
      {
        _id: id,
        userId: user.id,
      },
      body,
      {
        new: true,
      }
    );

    if (!test) {
      return NextResponse.json(
        {
          message: "Test not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(test);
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

export async function DELETE(
  request: Request,
  { params }: Params
) {
  try {
    await connectDB();

    const token = getTokenFromHeader(
      request.headers.get("authorization")
    );

    const user = verifyToken(token);

    const { id } = await params;

    const test = await Test.findOneAndDelete({
      _id: id,
      userId: user.id,
    });

    if (!test) {
      return NextResponse.json(
        {
          message: "Test not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      message: "Test deleted successfully",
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