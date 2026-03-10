import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { SignIn } from '@clerk/clerk-react';
export const Landing = () => {
    return (_jsxs("div", { className: "min-h-screen bg-gradient-to-br from-primary to-secondary flex flex-col items-center justify-center p-4", children: [_jsxs("div", { className: "text-center mb-8", children: [_jsx("h1", { className: "text-5xl font-bold text-white mb-4", children: "\uD83D\uDCF1 MediaHub" }), _jsx("p", { className: "text-xl text-white/90", children: "Share your moments, connect with friends" })] }), _jsx("div", { className: "w-full max-w-md", children: _jsx("div", { className: "bg-white rounded-lg shadow-lg p-8", children: _jsx(SignIn, { redirectUrl: "/feed" }) }) }), _jsx("div", { className: "mt-8 text-white text-center text-sm", children: _jsx("p", { children: "Powered by Clerk Authentication" }) })] }));
};
export default Landing;
