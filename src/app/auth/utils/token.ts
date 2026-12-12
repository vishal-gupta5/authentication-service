import JWT from "jsonwebtoken";

export interface UserTokenPayload {
  id: string;
}

let JWT_SECRET = "jwtsecrettoken";

export function createUserToken(payload: UserTokenPayload) {
  const token = JWT.sign(payload, JWT_SECRET, {
    expiresIn: "1d",
  });
  return token;
}

export function verifyUserToken(token: string) {
  try {
    const payload = JWT.verify(token, JWT_SECRET) as UserTokenPayload;
    return payload;
  } catch (err) {
    return null;
  }
}
