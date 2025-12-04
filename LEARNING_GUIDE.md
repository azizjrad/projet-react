# Code Explanation for Beginners 📚

This file explains the key concepts used in the Recipe Explorer project.

## React Hooks Used

### useState
Used to store and update data in a component.
```javascript
const [isSaved, setIsSaved] = useState(false);
```
- `isSaved` is the current value
- `setIsSaved` is the function to update it
- `false` is the initial value

### useEffect
Runs code when the component loads or when specific values change.
```javascript
useEffect(() => {
  setRecipes(recipesData);
}, []);
```
- The code inside runs when component mounts
- `[]` means it only runs once

### useParams
Gets parameters from the URL (from React Router).
```javascript
const { id } = useParams();
```
- If URL is `/recipe/1`, then `id` will be `1`

## React Router Concepts

### BrowserRouter
Wraps the entire app to enable routing.

### Routes and Route
Defines which component shows for each URL path.
```javascript
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/recipes" element={<RecipeList />} />
</Routes>
```

### Link
Creates navigation links (like `<a>` but for React Router).
```javascript
<Link to="/recipes">Recipes</Link>
```

## Component Props

Props pass data from parent to child components.
```javascript
// Parent passes data
<RecipeCard recipe={recipe} />

// Child receives data
function RecipeCard({ recipe }) {
  return <h3>{recipe.name}</h3>
}
```

## Array Methods

### map()
Transforms each item in an array.
```javascript
{recipes.map((recipe) => (
  <RecipeCard key={recipe.id} recipe={recipe} />
))}
```
- Creates a RecipeCard for each recipe
- `key` helps React track each item

### find()
Finds the first item that matches a condition.
```javascript
const recipe = recipes.find((r) => r.id === parseInt(id));
```

## Async/Await

Used for operations that take time (like API calls).
```javascript
const addFavorite = async () => {
  try {
    const { data, error } = await supabase
      .from('favorites')
      .insert([{ user_id: 'demo_user', recipe_id: recipe.id }]);
    
    if (error) throw error;
    alert('Success!');
  } catch (error) {
    alert('Error!');
  }
};
```
- `async` marks the function as asynchronous
- `await` waits for the operation to complete
- `try/catch` handles errors

## CSS Classes

We use simple class names for styling:
```javascript
<div className="recipe-card">
```
Then in CSS:
```css
.recipe-card {
  background: white;
  border-radius: 10px;
}
```

## File Organization

- **Components**: Reusable UI pieces (Header, Footer, Cards)
- **Pages**: Full pages (Home, RecipeList, RecipeDetail)
- **Data**: JSON files with static data
- **Services**: External API configurations (Supabase)

## Common Patterns

### Conditional Rendering
Show different content based on conditions.
```javascript
{isSaved ? 'Already saved' : 'Save recipe'}
```

### Disabled State
Disable a button based on state.
```javascript
<button disabled={isSaved || isLoading}>
```

## Tips for Learning

1. **Start with one component** - Understand how it works before moving to others
2. **Follow the data flow** - See how props pass data from parent to child
3. **Use console.log()** - Add `console.log(recipe)` to see what data looks like
4. **Break things!** - Change values and see what happens
5. **Read error messages** - They often tell you exactly what's wrong

## Next Steps

Once you understand this project, try:
1. Adding a search bar to filter recipes
2. Creating a favorites page to show saved recipes
3. Adding more fields to recipes (difficulty, category)
4. Implementing user authentication
5. Adding recipe ratings with stars

Happy learning! 🎓
