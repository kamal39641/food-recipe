import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
import tw from 'twrnc'

type Meal = {
  idMeal: string
  strMeal: string
  strMealThumb: string
}

const RecipesByCategory = () => {
  const { category } = useLocalSearchParams<{ category: string }>()
  const [meals, setMeals] = useState<Meal[]>([])
  const router = useRouter()

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      .then(res => res.json())
      .then(data => setMeals(data.meals))
  }, [])

  return (
    <View style={tw`flex-1 bg-white p-4`}>
      <Text style={tw`text-2xl font-bold mb-4`}>{category}</Text>

      <FlatList
        data={meals}
        keyExtractor={item => item.idMeal}
        numColumns={1}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: '/recipe/[id]',
                params: { id: item.idMeal },
              })
            }
            style={tw`w-full h-58 p-2`}
          >
            <Image
              source={{ uri: item.strMealThumb }}
              style={tw`h-48 rounded-xl`}
            />
            <Text style={tw`text-center mt-2`} numberOfLines={2}>
              {item.strMeal}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  )
}

export default RecipesByCategory
