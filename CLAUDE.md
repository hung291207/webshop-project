# WebTech webshop handoff

Work on main. Read PROJECT.md (teacher-managed, leave unchanged) and README.md, then check git status and git remote -v. This private GitHub copy is for switching computers. The university GitLab is the submission repository. Keep CLAUDE.md local on main. Commit or push only when asked. Use short messages like `req9: add to cart`.

## Resume with requirement 9

Requirements 1–8 are implemented through a59632c. Work one requirement at a time, starting with add to cart. Keep the existing function views, React components and plain CSS. Use short README updates and avoid unrelated rewrites. The course labs are outside this repo.

1. Inspect backend/shop/models.py, serializers.py, views.py and backend/webshop/urls.py. Item currently has a seller and no sale state. Use the authenticated buyer from request.user. Reject adding your own item on the server. Prevent duplicates and include the migration if you add a cart model.
2. Connect frontend/src/pages/Shop.jsx and components/ItemCard.jsx. App.jsx holds JWT state in memory. Follow AddItemForm.jsx for authenticated requests. Keep each buyer's cart separate and clear stale UI on sign-out.
3. Verify anonymous rejection, self-add rejection, two buyers adding the same listing, and continued public visibility. Adding an item never reserves it. Report results and stop for review.

## Run and verify

Follow README.md in two terminals. Use Python 3.12 or 3.13 and Node 22.12+ within 22.x. Create a fresh venv, install requirements, migrate, run Django on 8000, then npm ci and npm run dev in frontend on 5173. SQLite data and dependencies are excluded from Git.

On a fresh local database only, open http://localhost:8000/ and click Reset database. Anyone can use it and it deletes all users and listings. Keep the server local. Sign in as testuser4 with pass4 to buy from testuser1 through testuser3. Reloading clears login.

Previous checks passed for signup, login, adding and browsing items, and two resets in a temporary database. No automated tests were committed. Run Django check and test, frontend lint and build, and exercise the changed flow with separate users.

## Later work

Follow PROJECT.md for exact criteria. Suggested order after 9 is 10 search, 11 remove, 14 password, 15 inventory, 16 edit price, 12 checkout, then verify 13 routing, 17 usability and 18 performance. All five routes exist but Account and MyItems are placeholders. Preserve seller history when recording purchases. Checkout must stop the entire purchase on price or availability changes and leave unavailable items in the cart for manual removal.
