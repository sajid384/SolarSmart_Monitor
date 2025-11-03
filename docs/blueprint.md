# **App Name**: Solaris Monitor

## Core Features:

- User Authentication: Secure user authentication using Firebase Auth, including email/password login and signup.
- Role-Based Access: Implement role-based access control (Admin/User) to restrict functionalities based on user roles using Firebase Auth.
- Real-time Solar Data Display: Display simulated real-time solar data, including current solar power generated (kWh), energy consumed (kWh), money saved, and CO₂ reduction.
- Data Persistence and Retrieval: Utilize Firebase Firestore to store and fetch simulated solar data for each department, ensuring data persistence and easy retrieval.
- Energy Generation Trends Visualization: Generate dynamic charts showing daily and weekly energy generation trends and a comparison of energy used vs. generated using Chart.js.
- Alerting Tool: Display alerts based on energy generation levels (red alert if generation < 30% of target; green check if above 80%). The alerting module will use a tool that will intelligently decide when the alerts are triggered.
- Sustainability Impact Calculation: Calculate and display 'Total Trees Saved' and 'Equivalent Homes Powered' based on the CO₂ reduction and energy savings.

## Style Guidelines:

- Primary color: Moderate lime green (#D0F0C0) to evoke a sense of sustainability and growth.
- Background color: Light pale green (#F0FAF0) for a calm, clean, and natural feel.
- Accent color: Soft yellow-green (#C0FFC0) to highlight interactive elements.
- Body and headline font: 'PT Sans', a humanist sans-serif font combining a modern look with a little warmth.
- Use solar-themed icons for navigation and data representation.
- Clean dashboard layout with a Navbar containing links to Dashboard, Analytics, Impact, and Settings.
- Subtle transitions and animations for chart updates and alert displays.