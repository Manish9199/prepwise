"use server";

import { connectDB } from "@/db/mongodb";
import User from "@/model/user";
import { setSessionCookie, getCurrentUserId, signOut as signOutUtil } from "@/lib/utils/auth";

// Session duration (1 week)
const SESSION_DURATION = 60 * 60 * 24 * 7;

export async function signUp(params: SignUpParams) {
  const { name, email, password } = params;

  try {
    await connectDB();

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return {
        success: false,
        message: "User already exists. Please sign in.",
      };
    }

    // Create new user
    const user = new User({
      name,
      email,
      password,
    });

    await user.save();

    return {
      success: true,
      message: "Account created successfully. Please sign in.",
    };
  } catch (error: any) {
    console.error("Error creating user:", error);

    if (error.code === 11000) {
      return {
        success: false,
        message: "This email is already in use",
      };
    }

    return {
      success: false,
      message: "Failed to create account. Please try again.",
    };
  }
}

export async function signIn(params: SignInParams) {
  const { email, password } = params;

  try {
    await connectDB();

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return {
        success: false,
        message: "User does not exist. Create an account.",
      };
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return {
        success: false,
        message: "Invalid email or password.",
      };
    }

    // Set session cookie
    await setSessionCookie(user._id.toString());

    return {
      success: true,
      message: "Signed in successfully.",
    };
  } catch (error: any) {
    console.error("Error signing in:", error);

    return {
      success: false,
      message: "Failed to log into account. Please try again.",
    };
  }
}

// Sign out user by clearing the session cookie
export async function signOutUser() {
  await signOutUtil();
}

// Get current user from session cookie
export async function getCurrentUser(): Promise<User | null> {
  try {
    const userId = await getCurrentUserId();
    if (!userId) return null;

    await connectDB();
    const user = await User.findById(userId);
    
    if (!user) return null;

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
    } as User;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
}

// Check if user is authenticated
export async function isAuthenticated() {
  const user = await getCurrentUser();
  return !!user;
}
