import React from 'react';
import { ThemeProvider } from './ThemeContext';
import { LoaderProvider } from './LoaderProvider';


// Array of providers
const providers = [
    LoaderProvider,
    ThemeProvider


];

// The AppProvider component that wraps children with all providers
export const AppProvider = ({ children }) => {
    return providers.reduceRight(
        (acc, Provider) => <Provider>{acc}</Provider>,
        children
    );
};