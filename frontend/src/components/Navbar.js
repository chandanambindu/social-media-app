import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { useAuth, UserButton } from '@clerk/clerk-react';
export const Navbar = () => {
    const { isSignedIn } = useAuth();
    return (_jsx("nav", { className: "bg-white shadow-md sticky top-0 z-50", children: _jsxs("div", { className: "max-w-6xl mx-auto px-6 py-4 flex justify-between items-center", children: [_jsx(Link, { to: "/", className: "text-2xl font-bold text-primary", children: "\uD83D\uDCF1 MediaHub" }), _jsx("div", { className: "flex gap-6 items-center", children: isSignedIn && (_jsxs(_Fragment, { children: [_jsx(Link, { to: "/feed", className: "text-gray-700 hover:text-primary font-semibold", children: "Feed" }), _jsx(Link, { to: "/explore", className: "text-gray-700 hover:text-primary font-semibold", children: "Explore" }), _jsx(Link, { to: "/profile", className: "text-gray-700 hover:text-primary font-semibold", children: "Profile" }), _jsx(UserButton, {})] })) })] }) }));
};
