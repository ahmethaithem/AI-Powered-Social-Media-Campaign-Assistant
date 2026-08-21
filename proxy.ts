import { withAuth } from "next-auth/middleware";
import { getAuthSecret } from "@/lib/auth/env";

export default withAuth({
  secret: getAuthSecret(),
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized: ({ token }) => Boolean(token),
  },
});

export const config = {
  matcher: ["/dashboard/:path*"],
};
