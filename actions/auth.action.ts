import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

// Example login logic
export const signIn = async ({ email, password }: { email: string, password: string }) => {
  await connectDB();
  const user = await User.findOne({ email });

  if (!user) throw new Error("User not found");

  // Compare password with hashed value here
  return user;
};
