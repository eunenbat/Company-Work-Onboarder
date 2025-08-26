export default interface User {
    id: number,
    firstName: string,
    lastName: string,
    email: string,
    phone: string,
    active: boolean,
    admin: boolean,
    status: string,
    // companies: number[]
}