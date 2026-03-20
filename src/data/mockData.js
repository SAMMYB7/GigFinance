export const initialUsers = [
  {
    name: "Admin Ops",
    email: "admin@gigfinance.io",
    password: "admin123",
    role: "admin",
  },
  {
    name: "Ravi Kumar",
    email: "rider@gigfinance.app",
    password: "rider123",
    role: "user",
  },
  {
    name: "Insurer One",
    email: "insurer@gigfinance.io",
    password: "insurer123",
    role: "insurer",
  },
];

export const userScreens = [
  "Dashboard",
  "My Policy",
  "My Claims",
  "Notifications",
];

export const adminScreens = [
  "Overview",
  "Live Events",
  "Queue",
  "Workers",
];

export const insurerScreens = [
  "Overview",
  "Zone Analytics",
  "Risk Forecast",
  "Payouts",
];

export const plans = [
  { name: "Standard", premium: 57, capHourly: 120, weeklyLimit: 1200 },
  { name: "Pro Shield", premium: 99, capHourly: 160, weeklyLimit: 1500 },
  { name: "Max Cover", premium: 149, capHourly: 200, weeklyLimit: 2000 },
];

export const claimSeed = [
  { event: "Rain", zone: "Kondapur", hours: 4, amount: 480, status: "PAID", date: "Mar 20" },
  { event: "Curfew", zone: "Gachibowli", hours: 5, amount: 600, status: "PAID", date: "Mar 19" },
  { event: "Rain", zone: "Madhapur", hours: 2, amount: 240, status: "PROCESSING", date: "Mar 20" },
];
