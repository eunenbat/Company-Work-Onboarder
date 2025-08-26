export default interface User {
    id: number,
    first: string,
    last: string,
    email: string,
    phone: string,
    active: boolean,
    admin: boolean,
    status: string,
    // companies: number[]
}