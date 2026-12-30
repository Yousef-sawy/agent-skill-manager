import {
  Info,
  LayoutDashboard,
  LogIn,
  LogOut,
  Sparkles,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { logout } from "@/app/actions/auth";
import { getCurrentUser } from "@/app/lib/auth";
import HeaderMenu from "./HeaderMenu";
import ThemeToggle from "./ThemeToggle";

function Header() {
  return (
    <header className="navbar bg-base-200 shadow-sm relative z-40">
      <Link href="/" className="btn btn-ghost text-xl">
        Agent Skill Manager
      </Link>
      <div className="flex-1"></div>
      <div className="md:order-last">
        <ThemeToggle />
      </div>
      <HeaderMenu>
        <li>
          <Link href="/skills">
            <Sparkles className="size-5 md:hidden" />
            Skills
          </Link>
        </li>
        <li>
          <Link href="/about">
            <Info className="size-5 md:hidden" />
            About
          </Link>
        </li>
        {/* Reads the session cookie, so it streams in after the static shell */}
        <Suspense fallback={<li className="skeleton h-6 w-28 max-md:m-3"></li>}>
          <AuthLinks />
        </Suspense>
      </HeaderMenu>
    </header>
  );
}

async function AuthLinks() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <>
        <li>
          <Link href="/login">
            <LogIn className="size-5 md:hidden" />
            Login
          </Link>
        </li>
        <li>
          <Link href="/register">
            <UserPlus className="size-5 md:hidden" />
            Register
          </Link>
        </li>
      </>
    );
  }

  return (
    <>
      <li>
        <Link href="/dashboard">
          <LayoutDashboard className="size-5 md:hidden" />
          Dashboard
        </Link>
      </li>
      <li>
        <form action={logout}>
          <button className="cursor-pointer">
            <LogOut className="size-5 md:hidden" />
            Logout ({user.name})
          </button>
        </form>
      </li>
    </>
  );
}

export default Header;
