# WebShop Course Project

Course: Web Technologies 2026

Hung Nguyen - vhnguy@utu.fi

See [PROJECT.md](PROJECT.md) for course requirements.

## Implemented requirements

- **1. Project folder.** README, backend dependencies, and frontend package files.
- **2. Backend.** Django renders the landing page. Django REST Framework serves item JSON. SQLite stores items.
- **3. Frontend.** React shop.
- **4. Database population.** Use **Reset database** on the landing page to replace all users and items with 6 test users and 30 items.
- **5. Browse.** Anyone can see listings from all sellers with their title, description, price, and date added.
- **6. Create account.** Sign up with a username, email, and password.
- **7. Login.** Sign in with an existing username and password.
- **8. Add item.** Signed-in users can list items for sale.
- **9. Add to cart.** Signed-in users can add other sellers' items to their own saved cart. Items remain available to other buyers.
- **10. Search.** Anyone can search item titles. Each search sends a new API request.
- **11. Remove from cart.** Buyers can remove items from their own cart.
- **12. Pay.** Review **Your cart** and select **Pay** to buy all items together. This simulates a purchase without real money.
- **13. Routing.** The React shop has five routes on port 5173: `/` (shop), `/signup`, `/login`, `/account` and `/myitems`. Use the navigation links to switch pages without reloading.
- **14. Edit account.** Signed-in users can change their password by entering their old and new passwords.
- **15. Display inventory.** Open **My items** to see your items on sale, sold items and purchases.
- **16. Edit item.** Under **My items → On sale**, select **Edit**, enter a new price and select **Save**. Items can still be edited while in someone else's cart.
- **17. Usability.** The shop shows a cart total, highlights price and availability changes, and keeps the listing form collapsed until you select **Add item**.
- **18. Performance.** The cart API loads items in one query and returns only the fields needed for checkout. The shop checks cart membership using a set of item IDs.

## Design

- Django renders `/` and serves item JSON at `/api/items/` through `ItemSerializer`.
- `GET /api/items/?search=...` filters titles by a case-insensitive partial match. An empty search shows all listings.
- `POST /api/signup/` validates signup fields and calls Django’s `create_user()` to hash the password.
- Django issues a JWT at `/api/auth/token/`. React checks `/api/users/me/` and keeps the access token in memory.
- `POST /api/users/me/password/` checks the old password and saves the new one using Django’s `set_password()`. Earlier access tokens stop working after the change.
- Anyone can read item listings. Signed-in users can send a `POST /api/items/` with the title, description, and price. Django records the seller and date added.
- SQLite uses `backend/db.sqlite3`. Migrations create the tables.
- `GET /api/users/me/items/` groups the signed-in user's inventory. Items keep their original seller and record the buyer when sold.
- `PATCH /api/items/<id>/price/` updates the price only for the seller's active listings.
- `GET /api/cart/` lists the signed-in buyer's cart. `POST /api/items/<id>/cart/` adds an item, rejects the buyer's own listings, and prevents duplicates.
- `DELETE /api/items/<id>/cart/` removes the item from the signed-in buyer's cart only.
- `POST /api/cart/pay/` checks the displayed prices against the saved cart and current listings in one SQLite transaction. A successful purchase clears only the buyer's cart.
- Vite serves React on port 5173. React calls Django on port 8000. CORS allows the two local Vite origins.

## Run locally

Use Python 3.12 or 3.13 and Node.js 22.x (22.12 or later).

### Backend

From the project root in PowerShell:

```powershell
cd backend
py -3.13 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Use `py -3.12` if you have Python 3.12. On macOS or Linux, create the environment with `python3.13 -m venv .venv` (or `python3.12`) and activate it with `source .venv/bin/activate`.

### Frontend

Open a second terminal at the project root.

```sh
cd frontend
npm ci
npm run dev
```

Keep Vite on port 5173. Open the [Django landing page](http://localhost:8000/) and select **Open the shop**. A fresh database starts with no items.

Choose **Sign up** in the shop menu, fill in the three fields, and select **Create account**.

Use **Search by title** and select **Search** (or press Enter). Clear the field and search again to show all items.

Choose **Log in** to sign in. Reloading the page or choosing **Sign out** clears the sign-in state. Sign in again when the access token expires.

To change your password, open **Account**, enter both passwords and select **Change password**. Log in again with your new password.

After signing in, open **Shop** and use **Add item**. The listing appears in the shop after Django saves it.

Use **Add to cart** on another seller's listing. **Your cart** shows its title and price. Select **Remove** next to an item to take it out of your cart. Signing out hides the cart and signing back in restores it.

If a price changes, review the updated price and select **Pay** again. Remove unavailable items manually. Neither case buys anything until the whole cart is ready. Successful purchases appear under **My items → Purchased**.

If port 8000 is unavailable, run `python manage.py runserver 18000` and set `VITE_API_URL=http://localhost:18000/api` in `frontend/.env.local` before starting Vite. Open the landing page on port 18000.
