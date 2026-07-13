// Seed data for the mock task service — internal admin to-dos for running
// the shop (restocking, onboarding, reporting, etc). `assigneeId` references
// a user id from data/users.js.

export const tasks = [
  {
    "id": 1,
    "title": "Restock building blocks",
    "description": "Reorder Mega Brick Castle and Star Voyage Space Station from supplier.",
    "status": "in-progress",
    "priority": "high",
    "assigneeId": 5,
    "dueDate": "2026-07-15",
    "createdAt": "2026-01-05T00:00:00.000Z",
    "updatedAt": "2026-01-06T00:00:00.000Z"
  },
  {
    "id": 2,
    "title": "Photograph new arrivals",
    "description": "Shoot product photos for the arts & crafts spring lineup.",
    "status": "todo",
    "priority": "medium",
    "assigneeId": 3,
    "dueDate": "2026-07-18",
    "createdAt": "2026-01-08T00:00:00.000Z",
    "updatedAt": "2026-01-08T00:00:00.000Z"
  },
  {
    "id": 3,
    "title": "Reconcile weekly sales report",
    "description": "Cross-check last week's sales against the payment processor.",
    "status": "todo",
    "priority": "high",
    "assigneeId": 1,
    "dueDate": "2026-07-13",
    "createdAt": "2026-01-11T00:00:00.000Z",
    "updatedAt": "2026-01-11T00:00:00.000Z"
  },
  {
    "id": 4,
    "title": "Renew business insurance",
    "description": "Policy expires end of month — get renewal quotes.",
    "status": "todo",
    "priority": "high",
    "assigneeId": 1,
    "dueDate": "2026-07-25",
    "createdAt": "2026-01-14T00:00:00.000Z",
    "updatedAt": "2026-01-14T00:00:00.000Z"
  },
  {
    "id": 5,
    "title": "Update holiday shipping banner",
    "description": "Swap the homepage banner to the summer shipping cutoff dates.",
    "status": "done",
    "priority": "low",
    "assigneeId": 6,
    "dueDate": "2026-07-05",
    "createdAt": "2026-01-17T00:00:00.000Z",
    "updatedAt": "2026-01-18T00:00:00.000Z"
  },
  {
    "id": 6,
    "title": "Onboard Mei Lin Tan",
    "description": "Prepare accounts and training material before her start date.",
    "status": "in-progress",
    "priority": "medium",
    "assigneeId": 2,
    "dueDate": "2026-07-20",
    "createdAt": "2026-01-20T00:00:00.000Z",
    "updatedAt": "2026-01-21T00:00:00.000Z"
  },
  {
    "id": 7,
    "title": "Audit low-stock items",
    "description": "Review every product flagged low-stock or out-of-stock this week.",
    "status": "todo",
    "priority": "high",
    "assigneeId": 5,
    "dueDate": "2026-07-14",
    "createdAt": "2026-01-23T00:00:00.000Z",
    "updatedAt": "2026-01-23T00:00:00.000Z"
  },
  {
    "id": 8,
    "title": "Refresh FAQ answers",
    "description": "Update the About page FAQ with the new return window.",
    "status": "done",
    "priority": "low",
    "assigneeId": 3,
    "dueDate": "2026-07-02",
    "createdAt": "2026-01-26T00:00:00.000Z",
    "updatedAt": "2026-01-27T00:00:00.000Z"
  },
  {
    "id": 9,
    "title": "Negotiate plush supplier contract",
    "description": "Renew the annual contract with the plush toy manufacturer.",
    "status": "todo",
    "priority": "medium",
    "assigneeId": 8,
    "dueDate": "2026-08-01",
    "createdAt": "2026-01-29T00:00:00.000Z",
    "updatedAt": "2026-01-29T00:00:00.000Z"
  },
  {
    "id": 10,
    "title": "Fix analytics rounding bug",
    "description": "Average rating occasionally shows an extra decimal on mobile.",
    "status": "in-progress",
    "priority": "low",
    "assigneeId": 9,
    "dueDate": "2026-07-17",
    "createdAt": "2026-02-01T00:00:00.000Z",
    "updatedAt": "2026-02-02T00:00:00.000Z"
  },
  {
    "id": 11,
    "title": "Plan back-to-school promo",
    "description": "Draft a discount plan for educational toys in August.",
    "status": "todo",
    "priority": "medium",
    "assigneeId": 2,
    "dueDate": "2026-07-28",
    "createdAt": "2026-02-04T00:00:00.000Z",
    "updatedAt": "2026-02-04T00:00:00.000Z"
  },
  {
    "id": 12,
    "title": "Review suspended account",
    "description": "Follow up with Tomasz Wisniewski's return-to-work date.",
    "status": "todo",
    "priority": "high",
    "assigneeId": 1,
    "dueDate": "2026-07-16",
    "createdAt": "2026-02-07T00:00:00.000Z",
    "updatedAt": "2026-02-07T00:00:00.000Z"
  },
  {
    "id": 13,
    "title": "Translate product tags",
    "description": "Add Spanish translations for top 20 product tags.",
    "status": "todo",
    "priority": "low",
    "assigneeId": 3,
    "dueDate": "2026-08-05",
    "createdAt": "2026-02-10T00:00:00.000Z",
    "updatedAt": "2026-02-10T00:00:00.000Z"
  },
  {
    "id": 14,
    "title": "Warehouse safety check",
    "description": "Quarterly walkthrough of the fulfillment warehouse.",
    "status": "done",
    "priority": "medium",
    "assigneeId": 5,
    "dueDate": "2026-07-01",
    "createdAt": "2026-02-13T00:00:00.000Z",
    "updatedAt": "2026-02-14T00:00:00.000Z"
  },
  {
    "id": 15,
    "title": "Set up marketing dashboard",
    "description": "Give Fatima Al-Sayed access once she joins.",
    "status": "todo",
    "priority": "low",
    "assigneeId": 10,
    "dueDate": "2026-07-30",
    "createdAt": "2026-02-16T00:00:00.000Z",
    "updatedAt": "2026-02-16T00:00:00.000Z"
  }
];
