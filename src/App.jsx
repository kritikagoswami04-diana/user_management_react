import { AuthProvider } from "@/contexts/auth-context";
import { CartProvider } from "@/contexts/cart-context";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { useEffect } from "react";
import { defineRoute, RouteRenderer, RouterProvider, useLocation, useNavigate } from "@/src/lib/router";
import LoginPage from "@/src/pages/login";
import DashboardPage from "@/src/pages/dashboard";
import UsersPage from "@/src/pages/users";
import UserDetailsPage from "@/src/pages/user-details";
import ProductsPage from "@/src/pages/products";
import ProductDetailsPage from "@/src/pages/product-details";
import BlogsPage from "@/src/pages/blogs";
import BlogDetailsPage from "@/src/pages/blog-details";
import TasksPage from "@/src/pages/tasks";
import CartPage from "@/src/pages/cart";

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="mt-2 text-muted-foreground">This route does not exist.</p>
      </div>
    </div>
  );
}

function RedirectHome() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/login");
  }, [navigate]);

  return null;
}

function DashboardRoute({ children }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}

function RoutedApp() {
  const pathname = useLocation();

  if (pathname !== "/login" && pathname !== "/") {
    return (
      <DashboardRoute>
        <RouteRenderer fallback={NotFoundPage} />
      </DashboardRoute>
    );
  }

  return <RouteRenderer fallback={NotFoundPage} />;
}

const routes = [
  defineRoute("/", RedirectHome),
  defineRoute("/login", LoginPage),
  defineRoute("/dashboard", DashboardPage),
  defineRoute("/users", UsersPage),
  defineRoute("/users/:id", UserDetailsPage),
  defineRoute("/products", ProductsPage),
  defineRoute("/products/:id", ProductDetailsPage),
  defineRoute("/blogs", BlogsPage),
  defineRoute("/blogs/:id", BlogDetailsPage),
  defineRoute("/posts", BlogsPage),
  defineRoute("/posts/:id", BlogDetailsPage),
  defineRoute("/tasks", TasksPage),
  defineRoute("/cart", CartPage),
];

export default function App() {
  return (
    <RouterProvider routes={routes}>
      <AuthProvider>
        <CartProvider>
          <RoutedApp />
        </CartProvider>
      </AuthProvider>
    </RouterProvider>
  );
}
