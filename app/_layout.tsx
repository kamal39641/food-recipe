import { Stack } from 'expo-router'

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Home',   
        }}
      />
      <Stack.Screen
        name="recipes/[category]"
        options={{
          title: 'Recipes',   
        }}
      />
      <Stack.Screen
        name="recipe/[id]"
        options={{
          title: 'Recipe Details',   
        }}
      />
    </Stack>
  )
}
