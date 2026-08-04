import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Task from "@/models/Task";
import { getTokenFromHeader, verifyToken } from "@/lib/auth";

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

    const task = await Task.findOneAndUpdate(
      {
        _id: id,
        userId: user.id,
      },
      body,
      {
        new: true,
      }
    );

    if (!task) {
      return NextResponse.json(
        {
          message: "Task not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(task);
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

    const task = await Task.findOneAndDelete({
      _id: id,
      userId: user.id,
    });

    if (!task) {
      return NextResponse.json(
        {
          message: "Task not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      message: "Task deleted successfully",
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