Student Budget Planner
A personalized, role-based monthly expense tracker and savings management web application
built specifically for college students in India (using ₹ INR). The application separates student
spending needs into tailored divisions and enforces disciplined saving through an automated,
PIN-protected Locked Savings Vault.
✨ Key Features
1. Role-Based Login System
● Two Dedicated Profiles: Quick, distinct login paths for Girl and Boy divisions.
● Tailored Experience: Each profile loads custom expense categories, subtle theme
accents, and isolated localStorage data so budgets and expenses never overlap.
● Easy Profile Switching: Switch roles or log out seamlessly from the top navigation bar.
2. Automatic Budget Split & Live Dashboard
● Pay-Yourself-First Split: When entering a Total Monthly Budget (₹) and a Savings
Allocation (via fixed ₹ amount or percentage slider), the app automatically deducts the
savings first and transfers it into the Locked Savings Vault.
● Real-Time Metric Cards:
○ Total Monthly Budget: Full allowance/income entered for the month.
○ Locked Savings: Protected funds excluded from daily spending.
○ Total Spent: Running sum of all logged expenses.
○ Spendable Remaining Balance: Calculated as Total Budget - Locked Savings -
Total Spent (color-coded green when healthy and red if overspent).
3. 🔒 Locked Savings Vault Panel
● Protected by Default: Savings remain locked behind a padlock state and cannot be
touched by regular expense entries.
● PIN-Protected Unlocking: Students set a custom 4-digit PIN to unlock the vault only
when genuinely needed.
● Controlled Withdrawals: Once unlocked, users can either log a direct withdrawal with a
reason or transfer an emergency amount back into their spendable balance, then re-lock
the vault immediately.
4. Expense Tracking & Visual Analytics
● Pre-Loaded Sample Data: Starts with realistic student monthly expenses out of the box
(with a one-click option to reset or clear sample data).
● Overspending Alerts: Warns the student if an expense exceeds their spendable
remaining balance.
● Category Breakdown: Visual bar/pie charts and an itemized expense ledger with edit and delete controls.
📊 Expense Categories by Division
👩 Girl Division Categories
Category Included Sub-Items
Accommodation Hostel Rent, PG Rent, Maintenance/Electricity
Health & Wellness Sanitary Products, Medicines, Hospital Bills,
Private Girl Expenses
Food & Drinks Snacks, Fruits, Veggies, Drinks/Beverages,
Mess/Canteen Meals
Outings & Social Trips, Movie Nights, Parties, Cafe Hangouts
Education Monthly Courses, Online Certifications, College
Projects, Books/Stationery
Personal Spending Dresses/Clothing, Jewelry, Footwear, Skincare,
Personal Healthcare
Transportation Auto, Uber, Rapido, Taxi, Bus Fare, Metro
👨 Boy Division Categories
Category Included Sub-Items
Accommodation Hostel Rent, PG Rent, Room Utilities
Health & Wellness Hospital Bills, Medicines, Personal Checkups,
Gym/Fitness
Food & Drinks Drinks/Beverages, Snacks, Fruits, Vegetables,
Mess/Tiffin
Outings & Social Movies, Trips, Parties, Hangouts
Education Project Money, Monthly Courses, Study
Materials/Books
Personal Spending Online Games, Mall Gaming Zones (Strikers,
Hammer King, Arcade), Casino/Gaming
Credits, Personal Gear
Transportation Taxi, Rapido, Uber, Metro, Bus Fare, Auto
🛠️ Tech Stack & Storage
● Frontend: HTML5, CSS3 / Tailwind CSS, JavaScript / React
● Charts & Icons: Chart.js / Recharts & Lucide Icons
● Persistence: Browser localStorage (stores profile budgets, expense logs, PIN
configuration, and vault withdrawal history locally without requiring an external database)
🚀 Getting Started
1. Clone or Download the Project
git clone
https://github.com/your-username/student-budget-planner.git cd student-budget-planner
2. Install Dependencies (if using React/Vite)
npm install
3. Run the Application
npm run dev
(If built as a standalone single-file HTML app, simply open index.html directly in any
modern web browser.)
💡 Usage Workflow
1. Select Login as Girl or Login as Boy on the welcome screen.
2. Enter your Total Monthly Budget (₹) and choose how much you want to auto-split into
savings.
3. Set a 4-digit PIN on the Locked Savings Vault panel to secure your saved funds.
4. Track daily expenses using the Add Expense button and monitor your remaining
spendable balance.
5. Unlock the Savings Vault only when you need to withdraw savings or cover an emergency