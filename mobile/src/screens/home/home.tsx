import axios from 'axios';
import { useEffect, useState } from 'react';
import {router} from 'expo-router';
import { StyleSheet, FlatList, Text, Image, TouchableOpacity, View } from "react-native";
import { estilo } from './styles';

interface IMeal {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strYoutube: string;

  [key: string]: any;
}

export const Home = () => {
    const [valueApi, setValueApi] = useState<IMeal[]>([])

    const requestApi = async () => {
        const response = await axios.get(
            "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken"
        );

        setValueApi(response.data.meals);
    };

    useEffect(() => {
        requestApi()
    }, [])

    return (
        <View style={estilo.container}>
            <View
                style={{
                    backgroundColor: '#FF8C00',
                    padding: 15,
                    borderRadius: 6,
                    marginVertical: 10,
                }}
            >
                <Text
                    style={{
                        fontSize: 24,
                        fontWeight: 'bold',
                        color: '#fff',
                        textAlign: 'center',
                    }}
                >
                    🍽 Receitas de Frango
                </Text>

                <Text
                    style={{
                        color: '#fff',
                        textAlign: 'center',
                        marginTop: 5,
                        fontSize: 16,
                    }}
                >
                    {valueApi.length} receitas encontradas
                </Text>
            </View>
            
            <FlatList
                data={valueApi}
                keyExtractor={(item) => item.idMeal}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={{
                            backgroundColor: '#fff',
                            margin: 10,
                            borderRadius: 16,
                            overflow: 'hidden',
                            elevation: 4,
                            paddingBottom: 10,
                        }}
                        onPress={() =>
                            router.push({
                                pathname: "/details",
                                params: {
                                    meal: JSON.stringify(item)
                                }
                            })
                        }
                    >
                        <Image
                            source={{ uri: item.strMealThumb }}
                            style={{
                                width: '100%',
                                height: 220,
                                borderRadius: 10
                            }}
                        />

                        <Text
                            style={{
                                fontSize: 18,
                                fontWeight: 'bold',
                                paddingHorizontal: 12,
                                paddingTop: 10,
                            }}
                        >
                            {item.strMeal}
                        </Text>
                        <Text
                            style={{
                                color: '#666',
                                paddingHorizontal: 12,
                            }}
                        >
                            {item.strCategory} • {item.strArea}
                        </Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}