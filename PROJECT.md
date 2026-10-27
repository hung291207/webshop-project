> [!IMPORTANT]
> This file is managed by your teacher. Do not edit it.
> Future instruction updates may replace its contents.

# WebShop — Web Technologies 2026 course project

## Goal and working model

Build an individual web application in which users can buy and sell items. Use a **Django backend with an API**, a **React single-page frontend**, and **SQLite** for persistence.

Anonymous visitors can browse and search available items. Registered users can authenticate, buy and sell items, and view their inventory. An item is either on sale or sold; a bought item appears as purchased in the buyer's inventory and is no longer offered for sale.

Work in your own private university GitLab project repository. Implement your own solution; no teacher reference implementation is included. Use `README.md` for your solution documentation. `PROJECT.md` contains teacher-managed instructions.

## Mandatory requirements — 24 requirement points

**All mandatory requirements must be satisfied for the project to be graded.** Only requirements that you list as implemented in your README will be evaluated and graded.

1. **Project folder — 4 points**
   - Include a root `README.md` with your name and email address, a list of implemented requirements, dependency installation instructions, and instructions for starting and running the application.
   - Include a `backend/` directory containing the backend source and `requirements.txt`.
   - Include a `frontend/` directory containing the frontend source and `package.json` listing all used packages.
2. **Backend — 3 points**
   - Use Django and provide an API.
   - Serve JSON to the shop page and HTML for the landing page.
   - Use SQLite as the database.
3. **Frontend — 2 points**
   - Implement the shop using React.
4. **Automatic database population — 2 points**
   - Provide a link or button on the landing page that an anonymous visitor can use to clear and repopulate the database for evaluation.
   - Empty the database before each repopulation.
   - Generate six users. Three of these users are sellers, each owning ten items.
   - Use usernames `testuser1` through `testuser6`, passwords `pass1` through `pass6`, and corresponding email addresses `testuser1@shop.aa` through `testuser6@shop.aa`.
   - Update the landing page with a completion message after population.
5. **Browse — 3 points**
   - Any user can see items for sale from all users.
   - Each displayed item includes at least its title, description, price, and date added. An item photo is not required, but is allowed.
6. **Create account — 2 points**
   - Allow users to create an account using a username, password, and email address.
   - For evaluation, the specification asks that strong-password validation and email regular-expression checks not be enabled. This is an evaluation-specific simplification, not production security guidance.
7. **Login — 2 points**
   - Registered users can log in with their username and password.
8. **Add item — 3 points**
   - An authenticated user can offer an item for sale by supplying its title, description, and price.
   - Record the creation date automatically on the backend.
9. **Add to cart — 3 points**
   - Authenticated users can add items to a cart, but cannot add their own items.
   - Adding an item does not reserve it. It remains available for other users to search for and add to their carts.

## Optional requirements — 18 requirement points

Choose which optional requirements to implement in addition to the mandatory requirements.

10. **Search — 3 points**
    - Any user can search items by title.
    - Every search action sends a request to the API.
11. **Remove from cart — 1 point**
    - The buyer can remove an item from their cart.
12. **Pay — 3 points**
    - Show the buyer the list of items to be purchased.
    - When the buyer selects Pay, if any item's price has changed, halt the transaction, show a notification next to the affected item, and update its displayed price.
    - If any item is no longer available, halt the entire cart transaction and notify the buyer. Do not remove the unavailable item automatically; the buyer removes it manually before trying again.
    - On success, mark every purchased item sold and show it in the buyer's inventory without offering it for sale.
    - Purchases transfer ownership; do not integrate a real payment service.
13. **Routing — 2 points**
    - Implement the shop as a single-page application with browser-addressable routes: `/` (shop), `/signup`, `/login`, `/account` (edit account), and `/myitems` (inventory).
14. **Edit account — 2 points**
    - An authenticated user can change their password by providing the old and new passwords.
15. **Display inventory — 3 points**
    - Show the authenticated user's own items in three categories: on sale, sold, and purchased.
16. **Edit item — 2 points**
    - A seller can edit an item's price using an Edit button while it is on sale, even if it is already in another buyer's cart.
17. **Usability — 1 point**
    - Make the pages visually clear and easy to use on a regular desktop display.
18. **Performance — 1 point**
    - The application should load and respond to user actions in a timely manner.

## Scope

The mandatory requirements are the baseline preparation and validation path. Server-side pagination and automated testing are not additional project requirements. Testing lecture material is supplementary and outside the exam scope.

## Grading and clarification needed

The project is graded out of **40 points**, contributes **60% of the course grade**, and requires at least **20 points** to pass under the existing course gradebook contract. All mandatory requirements must also be satisfied for the project to be graded.

The source specification lists **42 requirement points** (24 mandatory and 18 optional), while its grading table and the Moodle gradebook use a **40-point maximum**. The instructor must clarify this discrepancy; this brief does not introduce a normalization, cap, or revised scoring policy.

For traceability, the source specification gives the following grading table. Its printed interval boundaries overlap; no new boundary rule is introduced here.

| Project grade | Percentage of maximum | Points in the source table |
| --- | --- | --- |
| 0 | 0–50% | 0–20 |
| 1 | 50–60% | 20–24 |
| 2 | 60–70% | 24–28 |
| 3 | 70–80% | 28–32 |
| 4 | 80–90% | 32–36 |
| 5 | 90–100% | 36–40 |

## Submission

Submit **online text in the Moodle project assignment**, containing:

1. The URL of your private university GitLab project repository.
2. Your student number.

Do not submit a ZIP or other file upload to Moodle. Keep your implementation in the assigned private GitLab repository and ensure that the course teachers can access it. Document the implemented requirements and complete installation/startup steps in your root `README.md`.

**Deadline, late-submission policy, and grading timetable:** these have not been confirmed for 2026 in the source course materials. Follow the instructor's confirmed Moodle announcement when published; no historical deadline is carried forward here.
