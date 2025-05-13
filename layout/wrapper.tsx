import { WrapperProps } from '@/typescript/layout.interface'
import React from 'react'
import Header from './header'
import Footer from './footer'

const Wrapper: React.FC<WrapperProps> = ({
    children, showHeaderFooter = true
}) => {
    return (
        <>
            <div className="flex flex-col min-h-screen">
                {showHeaderFooter && <Header />}
            </div>

            <main className="flex-grow container mx-auto px-4 py-6">
                {children}
            </main>

            {showHeaderFooter && <Footer />}
        </>
    )
}

export default Wrapper;