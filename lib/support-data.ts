export type SupportMessage = {
    id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    received: string;
    status: "New" | "In Progress" | "Resolved";
};

export const SUPPORT_MESSAGES: SupportMessage[] = [
    {
        id: "MSG-001",
        name: "Sophia Clark",
        email: "sophia.clark@email.com",
        subject: "Inquiry about family vacation",
        message: "I'm interested in a family vacation package to the coast. Could you provide more details?",
        received: "2024-07-26 10:00 AM",
        status: "New"
    },
    {
        id: "MSG-002",
        name: "Ethan Bennett",
        email: "ethan.bennett@email.com",
        subject: "Booking modification request",
        message: "I need to change the dates of my existing booking. Is this possible?",
        received: "2024-07-25 02:30 PM",
        status: "In Progress"
    },
    {
        id: "MSG-003",
        name: "Olivia Carter",
        email: "olivia.carter@email.com",
        subject: "Feedback on recent trip",
        message: "We had an amazing time on our recent trip to the mountains. Thank you for your excellent service!",
        received: "2024-07-24 09:15 AM",
        status: "Resolved"
    }
];
