import React from 'react';
import { createContext } from 'react';

export const productContext  = createContext(null)

const ProductProvider = ({ children }) => {
    return (
        <productContext.Provider value={{}}>
            {children}
        </productContext.Provider>
    );
};

export default ProductProvider;