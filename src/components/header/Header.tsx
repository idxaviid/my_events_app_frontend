import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { Menu, X, CalendarIcon, UserIcon } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { Button } from "../Button";

const navItems = [
    { to: "/", label: "All Events", icon: CalendarIcon },
    { to: "/my-events", label: "Attending", icon: UserIcon },
];

export function Header() {
    const { logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    const handleLogout = () => {
        logout();
        navigate("/");
        closeMobileMenu();
    };

    const getNavLinkClass = (isActive: boolean, isMobile: boolean) =>
        clsx(
            "flex items-center text-sm transition-colors",
            isActive
                ? "text-violet-400 font-medium"
                : "text-slate-400 hover:text-white",
            isMobile && "py-2 rounded-md"
        );

    const NavigationLinks = ({ isMobile = false }) => (
        <>
            {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                    key={to}
                    to={to}
                    onClick={isMobile ? closeMobileMenu : undefined}
                    className={({ isActive }) => getNavLinkClass(isActive, isMobile)}
                >
                    <Icon className="mr-2 h-4 w-4" />
                    {label}
                </NavLink>
            ))}
        </>
    );

    const AuthButtons = ({ isMobile = false }) => {
        const baseButtonClass = clsx(
            "text-sm font-medium transition-colors rounded-md",
            isMobile ? "px-3 py-2 mb-4" : "px-4 py-2"
        );

        if (isAuthenticated) {
            return (
                <Button variant="secondary" size="small" onClick={handleLogout}>
                    Logout
                </Button>
            );
        }

        return (
            <>
                <Link
                    to="/login"
                    onClick={isMobile ? closeMobileMenu : undefined}
                    className={clsx(
                        baseButtonClass,
                        "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:from-violet-500 hover:to-fuchsia-500 shadow-lg shadow-violet-500/25",
                        { "block text-center": isMobile }
                    )}
                >
                    Login
                </Link>
                <Link
                    to="/register"
                    onClick={isMobile ? closeMobileMenu : undefined}
                    className={clsx(
                        baseButtonClass,
                        "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white backdrop-blur-sm",
                        { "block text-center": isMobile }
                    )}
                >
                    Register
                </Link>
            </>
        );
    };

    return (
        <header className="relative border-b border-white/10 bg-black/40 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    <Link to="/" className="flex flex-shrink-0 flex-col">
                        <h1 className="text-lg font-bold text-white">
                            Event Management System
                        </h1>
                        <p className="text-xs text-slate-400">React | Go </p>
                    </Link>
                    <nav className="hidden items-center space-x-8 md:flex">
                        {isAuthenticated && (
                            <div className="flex items-center gap-6">
                                <NavigationLinks />
                            </div>
                        )}
                        <div className="flex items-center space-x-3">
                            <AuthButtons />
                        </div>
                    </nav>
                    <div className="md:hidden">
                        <Button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            variant="secondary"
                            icon={
                                isMobileMenuOpen ? (
                                    <X className="h-5 w-5" />
                                ) : (
                                    <Menu className="h-5 w-5" />
                                )
                            }
                        ></Button>
                    </div>
                </div>
                <div
                    className={clsx(
                        "transition-all duration-300 ease-in-out md:hidden",
                        isMobileMenuOpen ? "max-h-96 pb-4 opacity-100" : "max-h-0 opacity-0"
                    )}
                >
                    <nav className="border-t border-white/10 pt-4">
                        {isAuthenticated && (
                            <div className="mb-4 space-y-3">
                                <NavigationLinks isMobile />
                            </div>
                        )}

                        <AuthButtons isMobile />
                    </nav>
                </div>
            </div>
        </header>
    );
}