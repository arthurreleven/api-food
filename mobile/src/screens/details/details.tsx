import {View, StyleSheet, ScrollView, TouchableOpacity, Image, Text} from 'react-native'
import { router, useLocalSearchParams } from 'expo-router';


export const Details = () => {
  const { meal } = useLocalSearchParams();
  let parsedMeal = null;

  try {
    parsedMeal = meal ? JSON.parse(meal as string) : null;
  } catch (e) {
    console.log("Erro ao parsear:", e);
  }

  if (!parsedMeal) {
    return (
      <View style={styles.container}>
        <Text>Nenhuma receita encontrada</Text>
      </View>
    );
  }

  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = parsedMeal[`strIngredient${i}`];

    if (ingredient && ingredient.trim() !== '') {
      ingredients.push(ingredient);
    }
  }
  
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text>← Voltar</Text>
      </TouchableOpacity>
      <Image
        source={{ uri: parsedMeal.strMealThumb }}
        style={{
          width: '100%',
          height: 280,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
        }}
      />

      <View
        style={{
          alignItems: 'center',
          paddingHorizontal: 20,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: 'bold',
            marginTop: 20,
          }}
        >
          {parsedMeal.strMeal}
        </Text>

        <View
          style={{
            backgroundColor: '#fff',
            padding: 15,
            borderRadius: 12,
            width: '90%',
            marginTop: 15,
          }}
        >
          <Text>🍽 Categoria: {parsedMeal.strCategory}</Text>
          <Text>🌎 Origem: {parsedMeal.strArea}</Text>
        </View>

        <Text
          style={{
            fontSize: 20,
            fontWeight: 'bold',
            marginTop: 20,
          }}
        >
          Ingredientes
        </Text>

        {ingredients.map((item, index) => (
          <Text
            key={index}
            style={{ marginVertical: 3 }}
          >
            • {item}
          </Text>
        ))}

        <Text style={styles.section}>
          Modo de preparo
        </Text>

        <Text
          style={{
            textAlign: 'justify',
            lineHeight: 24,
            marginHorizontal: 10,
          }}
        >
          {parsedMeal.strInstructions}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF8F0',
    paddingBottom: 30,
  },

  image: {
    width: 250,
    height: 250,
    borderRadius: 10,
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  info: {
    fontSize: 16,
    marginBottom: 5,
  },

  section: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },

    elevation: 3,
  },
  });