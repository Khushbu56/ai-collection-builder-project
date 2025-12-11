import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ThemeToggle } from "@/components/ThemeToggle";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 transition-colors">
      <header className="bg-white dark:bg-neutral-900 border-b border-gray-200 dark:border-neutral-700 sticky top-0 z-50">
        <div className="w-full px-4 sm:px-6 lg:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <a
              href="/"
              className="text-2xl font-heading font-bold text-gray-900"
            >
              AI Collection Builder
            </a>
          </div>
          <nav className="flex items-center space-x-8">
            {isAuthenticated && (
              <>
                <ThemeToggle />

                <a
                  href="/"
                  className="text-gray-700 hover:text-orange-500 transition-colors"
                >
                  Dashboard
                </a>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">
                    {user?.name || user?.email}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 rounded-lg transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="min-h-[calc(100vh-80px)]">{children}</main>
    </div>
  );
}
