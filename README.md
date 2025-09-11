# Personal Finance Tracker
Helps the user track expenses like groveries, utilities, etc... and keep spending within a budget.
Render link: <https://a2-rohittallapragada-1.onrender.com>

## Features
- Add expenses with description, amount, category, and date
- View all expenses in a formatted table
- Monitor budget status by category with visual indicators
- Delete expenses from their history
- See real-time budget summaries with spending limits

## Instructions
1. Fill out expense form with information
2. Click "Add Expense" to submit an expense
3. View overall expense history in the table at the bottom
4. Monitor budget with the budget status
5. Delete expenses with the red "delete" button

## Technical Achievements

### Server Logic & Derived Fields
The server automatically calculates a **budget status** field for each expense based on the following:
- Expense category
- Amount being spent
- Budget limits for each category
- Current total spending in that category

### Expense Data Structure
- `description` (string): expense's purpose
- `amount` (number): amount spent (in dollars)
- `category` (string): category of spending
- `date` (string): time bought
- `budgetStatus` (string): status of current budget given the new expense

## Dynamic updates: 
The app dynamically updates content without page refreshes.

## Design/Evaluation Achievements

- Professional Styling: Matches the format and styling of a professional application (Used my National Grid and AT&T account weppages as a direct model)
- Flexbox CSS Integration: Adaptable and dynamic layout that avoids any awkward spacing or dimension issues
- Color Styling: Purple gradient for main color scheme rather than a completely flat color
- General Layout: Intuitive and simple design that still looks professional (Used my Software Engineering project webpages as a direct model)