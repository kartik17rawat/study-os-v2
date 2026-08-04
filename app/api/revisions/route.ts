import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Revision from "@/models/Revision";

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

    const revisions = await Revision.find({
      userId: user.id,
    }).sort({
      revisionDate: -1,
    });

    return NextResponse.json(revisions);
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

    const revision = await Revision.create({
      ...body,
      userId: user.id,
    });

    return NextResponse.json(revision, {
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