import React, { useState } from "react";
import { Box } from "lucide-react"
import { Button } from "./ui/Button";
import { useOutletContext } from "react-router";

export default function Navbar() {
    const { isSignedIn, userName, signIn, signOut } = useOutletContext<AuthContext>();


    const handleAuthClick = async () => {

        if(isSignedIn) {
            try{
                signOut();
                return
            } catch (error) {
                return console.error("Error signing out:", error);
            }
        }

        try{
            await signIn();
            return
        } catch (error) {
            return console.error("Error signing in:", error);
        }
    }

    return(
        <header className="navbar">
            <nav className="inner">
                <div className="left">
                    <div className="brand">
                        <Box className="logo" />
                        <span className="name">Roomify</span>
                    </div>
                    <ul className="links">
                        <a href="#">Product</a>
                        <a href="#">Pricing</a>
                        <a href="#">Community</a>
                        <a href="#">Enterprise</a>
                    </ul>
                </div>
                <div className="actions">
                    {isSignedIn ? (
                        <>
                            <span className="greeting">
                            { userName ? `Hi ${userName}` : 'Signed in' }
                            </span>
                            <Button onClick={handleAuthClick} size="sm" className="btn">
                                Log Out 
                            </Button>
                        </>
                        
                        
                    ) : (
                        <>
                            <Button onClick={handleAuthClick} size="sm" variant="ghost">
                                Log In
                            </Button>
                            <a href="#upload" className="cta">Get Started</a> 
                        </>
                    )}
                    
                </div>
            </nav>
        </header>
    )
}