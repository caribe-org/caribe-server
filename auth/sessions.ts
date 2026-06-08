

export function generateAuthToken(data: { userId: string }): string {
    const time = Date.now(); 
    const randomNumber = Math.random().toString(36).substring(2, 15);
    const dataToHash = `${data.userId}-${time}-${randomNumber}`;    
    const hash =  Bun.hash(dataToHash);
    return hash.toString();
}