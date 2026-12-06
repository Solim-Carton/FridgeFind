FridgeFind

FridgeFind is a single page application that helps home cooks decide what to make with the ingredients they already have. Enter what is in your fridge, see recipes that use those ingredients, open a recipe to read how to make it, and save favorites to a personal list.

Live site: https://fridgefinds-cgi7n4xje-gvu2.vercel.app/
Repository: https://github.com/Solim-Carton/FridgeFind
Author: Milos Garton

Problem Statement

Home cooks often do not know what to make with what is already in the fridge. Searching recipes one at a time is slow, and most recipe sites assume you will buy a new set of ingredients for every dish. That gets expensive, especially for spices and staples used only once, and unused food goes to waste. FridgeFind starts from what the user already owns and shows which recipes match, ranked by how many of the user's ingredients each recipe uses.





Page	
Home (ingredient search)	Home
Results	Results
Recipe detail	Recipe
Login and register	Login
Saved recipes (protected)	Saved
Mobile layout	Mobile
Features
Search recipes by one or more ingredients
Results ranked by how many of the user's ingredients each recipe uses
Recipe page with ingredients, measurements, and instructions
User registration, login, and logout with a JWT-style token
Protected Saved page that requires a login
Saved recipes stored per user and kept after a page refresh
Automatic logout when the session expires
Input validation, a CSRF token in the forms, and security headers
Loading, empty, and error messages for every request
Custom 404 page
Responsive layout with light and dark mode




Routes
Path	Page	Access
/	Home	Public
/results?ingredients=chicken,rice	Results	Public
/recipes/:id	Recipe detail (dynamic route)	Public
/pantry	Saved recipes	Logged-in users only
/login	Login	Public
/register	Register	Public
*	404 page	Public



API Integration

The app uses TheMealDB. All requests live in src/services/mealApi.js.

Base URL: https://www.themealdb.com/api/json/v1/<key>/

Testing

npx vitest run

Area	What is tested
Components	RecipeCard rendering, links, and button clicks
Authentication	Login, logout, register, restoring a login after refresh, ignoring expired and corrupted tokens, automatic logout on expiry
Protected routes	Redirect when logged out, access when logged in, redirect on an expired token



Future Enhancements

Saved pantry ingredients and a shopping list for missing items
Missing-ingredient counts on each result, and smarter ingredient matching
Ingredient autocomplete
Saved recipes synced across devices through the backend