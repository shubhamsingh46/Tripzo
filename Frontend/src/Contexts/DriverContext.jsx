import { createContext, useState } from 'react';

export const DriverDataContext = createContext();

const DriverContext = ({ children }) => {

    const [driver, setDriver] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)

    const updateDriver = (driverData) => {
        setDriver(driverData)
    }

    const value = {
        driver,
        setDriver,
        isLoading,
        setIsLoading,
        error,
        setError
    }

    return (
        <DriverDataContext.Provider value={{ driver, setDriver }}>
            {children}
        </DriverDataContext.Provider>
    )
}

export default DriverContext;
