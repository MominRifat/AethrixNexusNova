/** Management systems we can build. Figures and rows are made-up sample data for the preview screen. */
export interface ManagementSystem {
  id: string;
  name: string;
  summary: string;
  modules: string[];
  stats: { label: string; value: string }[];
  chartLabel: string;
  chart: number[];
  rows: { name: string; detail: string; status: string }[];
}

export const SYSTEMS: ManagementSystem[] = [
  {
    id: "school",
    name: "School and coaching",
    summary: "Attendance, fees and results in one place, with updates sent to parents.",
    modules: ["Students", "Attendance", "Fees", "Exams", "Notices"],
    stats: [{ label: "Students", value: "842" }, { label: "Present today", value: "94%" }, { label: "Fees due", value: "৳68,500" }],
    chartLabel: "Attendance this week",
    chart: [88, 92, 90, 95, 91, 94],
    rows: [
      { name: "Class 8, section A", detail: "38 of 40 present", status: "Marked" },
      { name: "Class 9, section B", detail: "41 of 44 present", status: "Marked" },
      { name: "Class 10, section A", detail: "Waiting for teacher", status: "Pending" },
    ],
  },
  {
    id: "clinic",
    name: "Clinic and hospital",
    summary: "Appointments, prescriptions and billing, without paper files.",
    modules: ["Appointments", "Patients", "Prescriptions", "Lab", "Billing"],
    stats: [{ label: "Appointments", value: "56" }, { label: "Waiting now", value: "7" }, { label: "Billed today", value: "৳42,300" }],
    chartLabel: "Patients by hour",
    chart: [30, 55, 80, 62, 95, 70],
    rows: [
      { name: "10:30, medicine", detail: "Follow-up visit", status: "Waiting" },
      { name: "10:45, dental", detail: "New patient", status: "Booked" },
      { name: "11:00, medicine", detail: "Report review", status: "Booked" },
    ],
  },
  {
    id: "pos",
    name: "POS and inventory",
    summary: "Sell at the counter, and stock updates across every branch.",
    modules: ["Sell", "Products", "Stock", "Suppliers", "Reports"],
    stats: [{ label: "Sales today", value: "৳91,200" }, { label: "Invoices", value: "134" }, { label: "Low stock", value: "9 items" }],
    chartLabel: "Sales this week",
    chart: [52, 60, 48, 74, 82, 100],
    rows: [
      { name: "Invoice 1042", detail: "3 items, bKash", status: "Paid" },
      { name: "Invoice 1041", detail: "1 item, cash", status: "Paid" },
      { name: "Rice, 5 kg", detail: "4 bags left", status: "Reorder" },
    ],
  },
  {
    id: "hr",
    name: "HR and payroll",
    summary: "Leave, attendance and salary worked out for you at the end of the month.",
    modules: ["Employees", "Attendance", "Leave", "Payroll", "Documents"],
    stats: [{ label: "Employees", value: "73" }, { label: "On leave", value: "4" }, { label: "Payroll ready", value: "96%" }],
    chartLabel: "Overtime hours",
    chart: [35, 42, 60, 38, 72, 50],
    rows: [
      { name: "Leave request", detail: "2 days, sales team", status: "Approve" },
      { name: "Salary sheet", detail: "December", status: "Ready" },
      { name: "New joiner", detail: "Documents missing", status: "Pending" },
    ],
  },
  {
    id: "restaurant",
    name: "Restaurant",
    summary: "Orders go from the table to the kitchen screen, then to the bill.",
    modules: ["Tables", "Orders", "Kitchen", "Menu", "Billing"],
    stats: [{ label: "Open tables", value: "11" }, { label: "In kitchen", value: "6" }, { label: "Sales today", value: "৳38,750" }],
    chartLabel: "Orders by hour",
    chart: [20, 45, 90, 58, 72, 100],
    rows: [
      { name: "Table 4", detail: "2 kacchi, 2 borhani", status: "Cooking" },
      { name: "Table 9", detail: "Bill requested", status: "Billing" },
      { name: "Takeaway 31", detail: "1 burger, 1 fries", status: "Ready" },
    ],
  },
  {
    id: "property",
    name: "Property and rent",
    summary: "Know which flat has paid, and send rent receipts automatically.",
    modules: ["Buildings", "Flats", "Tenants", "Rent", "Repairs"],
    stats: [{ label: "Flats", value: "48" }, { label: "Occupied", value: "45" }, { label: "Rent due", value: "৳1,12,000" }],
    chartLabel: "Rent collected",
    chart: [70, 82, 78, 90, 86, 95],
    rows: [
      { name: "Flat 3B", detail: "December rent", status: "Paid" },
      { name: "Flat 5A", detail: "December rent", status: "Due" },
      { name: "Flat 2C", detail: "Water line repair", status: "Open" },
    ],
  },
];
