export type Discount = {
    id: string;
    code: string;
    type: "Percentage" | "Fixed";
    value: string;
    status: "Active" | "Inactive";
};

export const DISCOUNTS: Discount[] = [
    {
        id: "DISC-001",
        code: "alsfhsjkd",
        type: "Percentage",
        value: "25%",
        status: "Active",
    },
    {
        id: "DISC-002",
        code: "adjslnd",
        type: "Fixed",
        value: "$30",
        status: "Inactive",
    },
    {
        id: "DISC-003",
        code: "jdfks",
        type: "Percentage",
        value: "25%",
        status: "Active",
    },
    {
        id: "DISC-004",
        code: "akdnls",
        type: "Percentage",
        value: "25%",
        status: "Active",
    },
    {
        id: "DISC-005",
        code: "kdtlkn",
        type: "Fixed",
        value: "$180",
        status: "Active",
    },
    {
        id: "DISC-006",
        code: "nsfkdjk",
        type: "Fixed",
        value: "$220",
        status: "Active",
    },
    {
        id: "DISC-007",
        code: "jfdnsj",
        type: "Fixed",
        value: "$150",
        status: "Active",
    },
];
