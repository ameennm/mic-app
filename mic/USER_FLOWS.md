# EMBASE Pro Clone - User Flow Guide

This guide details the complete user journey for the "College Management System" demo.

## 1. System Overview
The application simulates a comprehensive College ERP with three distinct portals:
- **Admin**: Full control over Academics, Fees, and Admissions.
- **Teacher**: Daily operations like Attendance, Leave, and Exam Duties.
- **Student**: Personal dashboard for Timetable, Attendance tracking, and Fees.

---

## 2. Admin User Flow
**Credentials**: `admin@test.com` / `password`

### A. Dashboard & Navigation
1.  **Login**: Enter credentials. Land on the **Dashboard**.
2.  **Sidebar**: Notice the persistent left sidebar with modules.
    -   *On Mobile*: Tap the "Hamburger Menu" in the top bar to open the drawer.

### B. Timetable Management
1.  **Navigate**: Click **Timetable**.
2.  **View**: See the weekly grid. Scroll horizontally to see all days.
3.  **Action**: Click any empty cell (e.g., Day 2, Slot 3).
4.  **Modal**: Select "Batch A", "Course", "Teacher", "Room". Click **Save**.
5.  **Result**: The cell fills with the new class details.

### C. Fee Collection
1.  **Navigate**: Click **Fees**.
2.  **View**: See the "Fee Collection" dashboard with a table of student dues.
3.  **Action**: Click **+ Add Demand**.
4.  **Modal**: Select "Ron Weasley", enter "Exam Fee", Amount "500", Due Date. Click **Save**.
5.  **Result**: A new row appears in the table marked "Due".

### D. Admissions
1.  **Navigate**: Click **Admission & TC**.
2.  **Action**: Click **New Admission**.
3.  **Wizard**:
    -   Step 1: Enter "Draco Malfoy", Email, Phone. Click **Next**.
    -   Step 2: Enter Parent Details. Click **Next**.
    -   Step 3: Select "Defense Against Dark Arts". Click **Next**.
    -   Step 4: Review Summary. Click **Submit Application**.
4.  **Result**: Success Toast appears.

### E. Leave Approval
1.  **Navigate**: Click **Leave Requests**.
2.  **View**: See pending leave requests from teachers (e.g., Prof. Snape).
3.  **Action**: Click **Approve** (Green Button).
4.  **Result**: Status changes to "Approved".

---

## 3. Teacher User Flow
**Credentials**: `teacher@test.com` / `password`

### A. Dashboard (Mobile First)
1.  **Login**: Enter credentials. Land on the **Home** tab.
2.  **Navigation**: Use the **Sticky Bottom Bar** to switch tabs.

### B. Mark Attendance
1.  **Navigate**: Tap **Attendance** (Calendar Icon).
2.  **Select**: Choose Date (defaults to today). Select the scheduled class (e.g., "09:00 - Potions").
3.  **Grid View**: See the roll list (Harry, Ron, Hermione...).
    -   *Default*: All Green (Present).
    -   **Action**: Tap "Harry Potter" -> Turns Red (Absent). Tap again -> Turns Orange (Late).
4.  **Submit**: Tap **Submit Attendance**.
5.  **Result**: Toast confirms "Attendance Marked & SMS Sent".

### C. Apply for Leave
1.  **Navigate**: Tap **Leave** (Busy Icon).
2.  **View**: See history of leaves (Sick Leave, etc.).
3.  **Action**: Tap the **+ FAB** (Floating Action Button) at the bottom right.
4.  **Modal**: Select Type "Casual", Date, Reason "Hogsmeade Trip". Tap **Apply**.
5.  **Result**: New "Pending" card appears in the list.

---

## 4. Student User Flow
**Credentials**: `student@test.com` / `password`

### A. Dashboard
1.  **Login**: Enter credentials.
2.  **Overview**: See the **Attendance Pie Chart** (Green/Red segments) showing current percentage.
3.  **Today's Schedule**: See the list of classes for the current day.

### B. Fee Payment
1.  **Navigate**: Tap **Fees** (Money Icon).
2.  **View**: See "My Fees".
    -   *Red Border Card*: Unpaid (e.g., Tuition).
    -   *Green Border Card*: Paid (e.g., Lab Fee).
3.  **Action**: Tap **Pay Now** on an unpaid card.
4.  **Gateway**: Mock Payment Modal appears. Click **Confirm Payment**.
5.  **Result**: Card turns Green. "Pay Now" becomes **View Receipt**.
6.  **Receipt**: Click **View Receipt** to see the HTML-generated printable receipt.

### C. Certificates
1.  **Navigate**: Tap **Certificates** (Hat Icon).
2.  **View**: List of available certificates (Bonafide, Conduct, TC).
3.  **Action**: Tap **View / Print**.
4.  **Result**: A professional certificate template appears with a mock QR code and Principal's signature placeholder.
