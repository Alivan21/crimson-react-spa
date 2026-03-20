import { ROUTES } from "./common/constant/routes";
import { decodeJwt } from "./common/utils/jwt";
import { SessionAuthCookies } from "./libs/cookies";
import { registerMiddleware } from "./libs/react-router";

registerMiddleware({
  // Index route handling middleware
  matcher: "^/$",
  handler: () => {
    const token = SessionAuthCookies.get();
    const isAuthenticated = token && decodeJwt(token) !== null;

    if (isAuthenticated) {
      return {
        redirect: ROUTES.PRIVATE.DASHBOARD,
      };
    } else {
      return {
        redirect: ROUTES.PUBLIC.LOGIN,
      };
    }
  },
});

registerMiddleware({
  // Match all routes
  matcher: ".*",
  handler: (request) => {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const token = SessionAuthCookies.get();
    const isAuthenticated = token && decodeJwt(token) !== null;

    const publicRoutes = [
      ROUTES.PUBLIC.LOGIN,
      ROUTES.PUBLIC.REGISTER,
      ROUTES.PUBLIC.FORGOT_PASSWORD,
      ROUTES.PUBLIC.RESET_PASSWORD,
      ROUTES.PUBLIC.VERIFY_EMAIL,
    ];

    const isPublicRoute = publicRoutes.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`)
    );

    if (!isPublicRoute && !isAuthenticated) {
      return {
        redirect: `${ROUTES.PUBLIC.LOGIN}?redirect=${encodeURIComponent(pathname)}`,
      };
    }

    if (isPublicRoute && isAuthenticated) {
      return {
        redirect: ROUTES.PRIVATE.DASHBOARD,
      };
    }

    return;
  },
});
