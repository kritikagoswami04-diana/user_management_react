import { createContext, useContext, useEffect, useMemo, useState } from "react";

const RouterContext = createContext(null);

function getPath() {
  return window.location.pathname || "/";
}

function navigateTo(href) {
  window.history.pushState({}, "", href);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function RouterProvider({ children, routes }) {
  const [pathname, setPathname] = useState(getPath);

  useEffect(() => {
    const handleLocationChange = () => setPathname(getPath());

    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  const value = useMemo(() => ({ pathname, routes, navigate: navigateTo }), [pathname, routes]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function Link({ href, children, onClick, ...props }) {
  return (
    <a
      href={href}
      onClick={(event) => {
        onClick?.(event);

        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        ) {
          return;
        }

        event.preventDefault();
        navigateTo(href);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

export function useNavigate() {
  const router = useContext(RouterContext);

  if (!router) {
    throw new Error("useNavigate must be used within RouterProvider");
  }

  return router.navigate;
}

export function useLocation() {
  const router = useContext(RouterContext);

  if (!router) {
    throw new Error("useLocation must be used within RouterProvider");
  }

  return router.pathname;
}

export function useParams() {
  const router = useContext(RouterContext);

  if (!router) {
    throw new Error("useParams must be used within RouterProvider");
  }

  const match = router.routes.find((route) => route.matcher.test(router.pathname));
  return match?.params(router.pathname) || {};
}

export function defineRoute(pattern, component) {
  const keys = [];
  const source = pattern
    .replace(/\/+$/, "")
    .replace(/:[^/]+/g, (param) => {
      keys.push(param.slice(1));
      return "([^/]+)";
    });
  const matcher = new RegExp(`^${source || "/"}$`);

  return {
    pattern,
    component,
    matcher,
    params(pathname) {
      const values = pathname.match(matcher)?.slice(1) || [];
      return keys.reduce((params, key, index) => {
        params[key] = decodeURIComponent(values[index] || "");
        return params;
      }, {});
    },
  };
}

export function RouteRenderer({ fallback }) {
  const router = useContext(RouterContext);

  if (!router) {
    throw new Error("RouteRenderer must be used within RouterProvider");
  }

  const match = router.routes.find((route) => route.matcher.test(router.pathname));
  const Component = match?.component || fallback;

  return <Component />;
}
