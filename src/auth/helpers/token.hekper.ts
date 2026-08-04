export const isTokenExpired = (token: string): boolean => {

    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const currentTime = Math.floor(Date.now() / 1000);

        return payload.exp <= currentTime;
    } catch (error) {
        return true;
    }
};

export const getTokenExpiration = (token: string): number | null => {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.exp;

    } catch (error) {
        return null;
    }
}