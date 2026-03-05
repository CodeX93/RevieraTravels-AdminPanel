export type BookingStatus = "confirmed" | "pending" | "cancelled";
export type UserStatus = "active" | "inactive";
export type TxStatus = "success" | "pending" | "refunded";
export type AffStatus = "active" | "inactive";

export interface Booking {
    id: string; customer: string; pkg: string; date: string; amount: string; status: BookingStatus;
}
export interface User {
    name: string; email: string; joined: string; bookings: number; spent: string; status: UserStatus;
}
export interface Package {
    name: string; dest: string; price: string; bookings: number; emoji: string; grad: string;
}
export interface Transaction {
    id: string; customer: string; amount: string; method: string; date: string; status: TxStatus;
}
export interface Affiliate {
    name: string; code: string; referrals: number; earned: string; pending: string; status: AffStatus;
}
export interface ChartPoint { month: string; rev: number; }

export const BOOKINGS: Booking[] = [
    { id: "#RV-10421", customer: "Sana Malik", pkg: "Maldives Escape", date: "Mar 04, 2026", amount: "$3,200", status: "confirmed" },
    { id: "#RV-10420", customer: "Ahmed Raza", pkg: "Bali Adventure", date: "Mar 03, 2026", amount: "$1,850", status: "confirmed" },
    { id: "#RV-10419", customer: "Fatima Shah", pkg: "Dubai Luxury Stay", date: "Mar 03, 2026", amount: "$2,400", status: "pending" },
    { id: "#RV-10418", customer: "Omar Farooq", pkg: "Istanbul Discovery", date: "Mar 02, 2026", amount: "$1,320", status: "confirmed" },
    { id: "#RV-10417", customer: "Aisha Khan", pkg: "Paris Honeymoon", date: "Mar 01, 2026", amount: "$4,100", status: "cancelled" },
    { id: "#RV-10416", customer: "Bilal Hussain", pkg: "Thailand Beach Hopping", date: "Feb 28, 2026", amount: "$2,750", status: "confirmed" },
    { id: "#RV-10415", customer: "Noor Javed", pkg: "Rome & Amalfi Coast", date: "Feb 27, 2026", amount: "$3,600", status: "pending" },
];

export const USERS: User[] = [
    { name: "Sana Malik", email: "sana@gmail.com", joined: "Jan 15, 2026", bookings: 4, spent: "$8,200", status: "active" },
    { name: "Ahmed Raza", email: "ahmed@gmail.com", joined: "Jan 20, 2026", bookings: 2, spent: "$3,400", status: "active" },
    { name: "Fatima Shah", email: "fatima@gmail.com", joined: "Feb 01, 2026", bookings: 1, spent: "$2,400", status: "active" },
    { name: "Omar Farooq", email: "omar@gmail.com", joined: "Feb 05, 2026", bookings: 3, spent: "$5,100", status: "active" },
    { name: "Aisha Khan", email: "aisha@gmail.com", joined: "Feb 10, 2026", bookings: 1, spent: "$0", status: "inactive" },
    { name: "Bilal Hussain", email: "bilal@gmail.com", joined: "Feb 22, 2026", bookings: 2, spent: "$4,200", status: "active" },
    { name: "Noor Javed", email: "noor@gmail.com", joined: "Mar 01, 2026", bookings: 1, spent: "$3,600", status: "active" },
];

export const PACKAGES: Package[] = [
    { name: "Maldives Escape", dest: "Maldives", price: "$3,200", bookings: 48, emoji: "🏝️", grad: "from-sky-500 to-indigo-600" },
    { name: "Bali Adventure", dest: "Indonesia", price: "$1,850", bookings: 62, emoji: "🌴", grad: "from-emerald-500 to-teal-600" },
    { name: "Dubai Luxury Stay", dest: "UAE", price: "$2,400", bookings: 35, emoji: "🏙️", grad: "from-amber-500 to-orange-600" },
    { name: "Istanbul Discovery", dest: "Turkey", price: "$1,320", bookings: 29, emoji: "🕌", grad: "from-purple-500 to-violet-700" },
    { name: "Paris Honeymoon", dest: "France", price: "$4,100", bookings: 21, emoji: "🗼", grad: "from-rose-500 to-pink-700" },
    { name: "Thailand Beach Hopping", dest: "Thailand", price: "$2,750", bookings: 54, emoji: "🐘", grad: "from-cyan-500 to-blue-600" },
];

export const TRANSACTIONS: Transaction[] = [
    { id: "TXN-8821", customer: "Sana Malik", amount: "$3,200", method: "Stripe", date: "Mar 04, 2026", status: "success" },
    { id: "TXN-8820", customer: "Ahmed Raza", amount: "$1,850", method: "Stripe", date: "Mar 03, 2026", status: "success" },
    { id: "TXN-8819", customer: "Fatima Shah", amount: "$2,400", method: "PayPal", date: "Mar 03, 2026", status: "pending" },
    { id: "TXN-8818", customer: "Omar Farooq", amount: "$1,320", method: "Stripe", date: "Mar 02, 2026", status: "success" },
    { id: "TXN-8817", customer: "Aisha Khan", amount: "$4,100", method: "Stripe", date: "Mar 01, 2026", status: "refunded" },
    { id: "TXN-8816", customer: "Bilal Hussain", amount: "$2,750", method: "PayPal", date: "Feb 28, 2026", status: "success" },
];

export const AFFILIATES: Affiliate[] = [
    { name: "Travel With Iqra", code: "TWI20", referrals: 28, earned: "$1,820", pending: "$420", status: "active" },
    { name: "Nomad Blogger PK", code: "NBP15", referrals: 15, earned: "$975", pending: "$225", status: "active" },
    { name: "GoTravelBlog", code: "GTB10", referrals: 9, earned: "$585", pending: "$0", status: "active" },
    { name: "PK Wanderers", code: "PKW12", referrals: 12, earned: "$780", pending: "$180", status: "active" },
    { name: "Expired Partner", code: "EXP00", referrals: 3, earned: "$195", pending: "$0", status: "inactive" },
];

export const CHART_DATA: ChartPoint[] = [
    { month: "Sep", rev: 28000 }, { month: "Oct", rev: 35000 },
    { month: "Nov", rev: 31000 }, { month: "Dec", rev: 42000 },
    { month: "Jan", rev: 38000 }, { month: "Feb", rev: 44800 },
    { month: "Mar", rev: 48320 },
];
