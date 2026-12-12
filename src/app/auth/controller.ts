import type { Request, Response } from "express";
import { signinPayloadModel, signupPayloadModel } from "./model.js";
import { db } from "../../db/index.js";
import { usersTable } from "../../db/schema.js";
import { eq } from "drizzle-orm";
import { createHmac, randomBytes } from "node:crypto";
import { createUserToken, type UserTokenPayload } from "./utils/token.js";

class AuthenticationController {
  static async handleSignup(req: Request, res: Response) {
    const validationResult = await signupPayloadModel.safeDecodeAsync(req.body);
    if (validationResult.error)
      return res.status(400).json({
        message: "Body Validation failed",
        error: validationResult.error.issues,
      });

    const { firstName, lastName, email, password } = validationResult.data;

    const userEmailResult = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (userEmailResult.length > 0)
      return res.status(400).json({
        error: "Duplicate Entry",
        message: `User with email ${email} already exists`,
      });

    const salt = randomBytes(32).toString("hex");
    const hash = createHmac("sha256", salt).update(password).digest("hex");

    const [result] = await db
      .insert(usersTable)
      .values({
        firstName,
        lastName,
        email,
        password: hash,
        salt,
      })
      .returning({ id: usersTable.id });

    return res.status(201).json({
      message: "User has been created successfully",
      data: { id: result?.id },
    });
  }

  static async handleSignin(req: Request, res: Response) {
    const validationResult = await signinPayloadModel.safeDecodeAsync(req.body);
    if (validationResult.error)
      return res.status(400).json({
        message: "Body validation failed!",
        error: validationResult.error.issues,
      });

    const { email, password } = validationResult.data;

    const [userSelect] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (!userSelect)
      return res
        .status(404)
        .json({ message: `user with email ${email} doesn't exist` });

    const salt = userSelect.salt!;
    const hash = createHmac("sha256", salt).update(password).digest("hex");

    if (userSelect.password !== hash)
      return res.status(400).json({ message: `Invalid Credentinals` });

    // Token: Banana hai
    const token = createUserToken({ id: userSelect.id });

    return res.status(200).json({
      message: "User has beed logged in successfully!",
      data: { token },
    });
  }

  static async getMe(req: Request, res: Response) {
    // @ts-ignore
    const { id } = req.user! as UserTokenPayload;

    const [userResult] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, id));

    return res.json({
      firstName: userResult?.firstName,
      lastName: userResult?.lastName,
      email: userResult?.email,
    });
  }
}

export default AuthenticationController;
