import { View, Text, Image, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useLocalSearchParams } from 'expo-router'
import tw from 'twrnc'

const RecipeDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>()
  const [meal, setMeal] = useState<any>(null)

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => setMeal(data.meals[0]))
  }, [])

  if (!meal) return null

  return (
    <ScrollView style={tw`bg-white`}>
      <Image source={{ uri: meal.strMealThumb }} style={tw`h-72`} />
      <View style={tw`p-4`}>
        <Text style={tw`text-3xl font-bold mb-2`}>{meal.strMeal}</Text>
        <Text style={tw`text-gray-600 mb-4`}>
          Category: {meal.strCategory}
        </Text>
        <Text style={tw`text-base leading-6`}>
          {meal.strInstructions}
        </Text>
      </View>
    </ScrollView>
  )
}

export default RecipeDetails
