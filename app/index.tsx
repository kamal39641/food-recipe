import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import tw from 'twrnc'
import { useRouter } from 'expo-router'

type Category = {
  idCategory: string
  strCategory: string
  strCategoryThumb: string
}

const Index = () => {
  const [categories, setCategories] = useState<Category[]>([])
  const router = useRouter()

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
      .then(res => res.json())
      .then(data => setCategories(data.categories))
  }, [])

  return (
    <View style={tw`flex-1 bg-white p-4`}>
      <Text style={tw`text-3xl font-bold mb-4`}>Food Categories</Text>

      <FlatList
        data={categories}
        keyExtractor={item => item.idCategory}
        numColumns={1}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: '/recipes/[category]',
                params: { category: item.strCategory },
              })
            }
            style={tw`w-full h-58 p-2`}
          >
            <Image
              source={{ uri: item.strCategoryThumb }}
              style={tw`h-48 rounded-xl`}
            />
            <Text style={tw`text-center mt-2 font-semibold`}>
              {item.strCategory}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  )
}

export default Index
