import { createBrowserRouter, Navigate } from "react-router-dom";
import { Layout } from "../views/Layout";
import { Home } from "../../auth/pages/home/Home";
import { ProductDetails } from "../../products/pages/ProductDetails";
import { AuthenticatedRoute, NotAuthenticatedRoute } from "./ProtectedRoutes";
import { lazy } from "react";
import { Login } from "../../auth/pages/login/Login";
import { Register } from "../../auth/pages/login/Register";
import { VerificationPage } from "../VerificationPage";
import { Perfil } from "../../perfil/Perfil";

const AuthLayout = lazy(() => import('../../auth/layout/AuthLayout'));
export const appRouter = createBrowserRouter([
    // Public Routes
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: '/productos/:id',
                element: <ProductDetails />
            },
        ],
    },
    {
        path: '/',
        element: (
            <NotAuthenticatedRoute>
                <AuthLayout />
            </NotAuthenticatedRoute>
        ),
        children: [
            {
                index: true,
                element: <Navigate to={'login'} replace />
            },
            {
                path: 'login',
                element: <Login />
            },
            {
                path: 'registro',
                element: <Register />
            },
            {
                path: 'verifiation',
                element: <VerificationPage />
            }
        ]
    },
    {
        path: '/',
        element: (
            <AuthenticatedRoute>
                <Layout />
            </AuthenticatedRoute>
        ),
        children: [
            {
                path: '/perfil',
                element: <Perfil />
            }
        ]
    },

    {
        path: '*',
        element: <Navigate to={'/'} />
    }
]);