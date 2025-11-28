# EMBASE Pro - Demo & User Guide

This guide explains how to demonstrate the application flow for screen recording. The app is designed to replicate the "EMBASE Pro Suit" experience.

## Deployment on Vercel
1.  Push the code to a GitHub repository.
2.  Import the project into Vercel.
3.  Vercel will auto-detect the Vite framework.
4.  Ensure the Build Command is `npm run build` and Output Directory is `dist`.
5.  Deploy. The `vercel.json` ensures client-side routing works.

## Demo Script (Screen Recording)

**Device Setup**:
-   Use Chrome DevTools (Device Toolbar) set to **iPhone 12/14 Pro** for Student/Teacher views.
-   Use **Desktop View** for Admin views.

### Scene 1: Admin Dashboard & Modules (Desktop)
1.  **Login**: `admin@test.com` / `password`.
2.  **Dashboard**: Show the Sidebar navigation.
3.  **Timetable**: Click "Timetable". Show the grid. Click a cell to show the "Assign Class" modal.
4.  **Fees**: Click "Fees". Show the list of student dues. Click "Add Demand" to show the modal.
5.  **Admissions**: Click "Admission & TC". Show the list of applicants. Click "New Admission" to show the wizard.
6.  **Leave Requests**: Click "Leave Requests". Show the table of pending leaves.

### Scene 2: Teacher Workflow (Mobile)
1.  **Login**: `teacher@test.com` / `password`.
2.  **Navigation**: Highlight the **Sticky Bottom Navigation Bar**.
3.  **Attendance**: Tap "Attendance". Select a date/class. Show the Student Grid. Tap a few students to mark Absent (Red). Click Submit.
4.  **Leave**: Tap "Leave". Tap the FAB (+ button). Fill the modal to apply for leave. See the new card appear in history.

### Scene 3: Student Workflow (Mobile)
1.  **Login**: `student@test.com` / `password`.
2.  **Dashboard**: Show the Attendance Pie Chart.
3.  **Fees**: Tap "Fees" icon. Show the "Tuition Term 1" card. Click "Pay Now". Show the success message/receipt view.

## Mock Data Info
-   The backend is fully mocked using MSW (Mock Service Worker).
-   Data resets on page reload (unless persisted in localStorage, which is not currently implemented for simplicity).
-   SMS and Payment Gateways are simulated with Toast notifications.
