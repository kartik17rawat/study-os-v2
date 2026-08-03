import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "studyos_secret_key";

export interface JwtPayload {
  id: string;
  email: string;
}

export function verifyToken(token: string): JwtPayload {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    return decoded as JwtPayload;
  } catch {
    throw new Error("Invalid or Expired Token");
  }
}

export function getTokenFromHeader(
  authorization: string | null
): string {
  if (!authorization) {
    throw new Error("Authorization header missing");
  }

  if (!authorization.startsWith("Bearer ")) {
    throw new Error("Invalid Authorization header");
  }

  return authorization.split(" ")[1];
}