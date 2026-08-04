import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Revision from "@/models/Revision";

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

    const revision =
      await Revision.findOneAndUpdate(
        {
          _id: id,
          userId: user.id,
        },
        body,
        {
          new: true,
        }
      );

    if (!revision) {
      return NextResponse.json(
        {
          message: "Revision not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(
      revision
    );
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

    const revision =
      await Revision.findOneAndDelete({
        _id: id,
        userId: user.id,
      });

    if (!revision) {
      return NextResponse.json(
        {
          message: "Revision not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      message:
        "Revision deleted successfully",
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