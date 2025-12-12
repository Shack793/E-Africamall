import { Menu } from "@/types/Menu";

export const menuData: Menu[] = [
  {
    id: 1,
    title: "Home",
    newTab: false,
    path: "/",
  },
  {
    id: 2,
    title: "Brand",
    newTab: false,
    path: "/shop-with-sidebar",
  },
  {
    id: 3,
    title: "Offers",
    newTab: false,
    path: "/shop-with-sidebar",
  },
  {
    id: 4,
    title: "Publication House",
    newTab: false,
    path: "/blogs/blog-grid",
  },
  {
    id: 5,
    title: "All Vendors",
    newTab: false,
    path: "/shop-with-sidebar",
  },
  {
    id: 6,
    title: "Vendor Zone",
    newTab: false,
    path: "/",
    submenu: [
      {
        id: 61,
        title: "Sign In",
        newTab: false,
        path: "/signin",
      },
      {
        id: 62,
        title: "Sign Up",
        newTab: false,
        path: "/signup",
      },
    ],
  },
];
