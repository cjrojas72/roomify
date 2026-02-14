import puter from "@heyputer/puter.js";

export const signIn = async () => {
    try {
        console.log("Signing in...");   
        await puter.auth.signIn();
    } catch (error) {
        console.error("Error signing in:", error);
    }
}

export const signOut = () => puter.auth.signOut();

export const getCurrentUser = async () => {
    try{
        return await puter.auth.getUser();
    } catch (error) {
        console.error("Error fetching user:", error);
    }
}