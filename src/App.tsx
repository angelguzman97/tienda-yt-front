
import { RouterProvider } from 'react-router-dom';

import './App.css';
import { appRouter } from './components/routes/app.route';
import { CheckAuthProvider } from './components/context/CheckAuthProvider';
import { Suspense } from 'react';
import { CustomLoader } from './components/custom/CustomLoader';

export const App = () => {
    return (
        <div className='App'>
            <CheckAuthProvider>
                <Suspense fallback={<CustomLoader />}>
                    <RouterProvider router={appRouter} />
                </Suspense>
            </CheckAuthProvider>
        </div>
    )
}
