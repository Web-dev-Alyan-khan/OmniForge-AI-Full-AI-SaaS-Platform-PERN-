import { clerkClient, getAuth } from "@clerk/express";

export const auth = async (req, res, next) => {
  try {
    const authData = getAuth(req);

    console.log("AUTH DATA:", authData);

    const userId = authData?.userId;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = await clerkClient.users.getUser(userId);

    req.userId = userId;
    req.plan = user.publicMetadata?.plan || "free";

    next();
  } catch (err) {
    console.log(err);
    return res.status(401).json({ message: "Unauthorized" });
  }
};