import { View, FlatList, Pressable, StyleSheet, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'

// navigation
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import { RootStackParamList } from '../App'

// data
import { PRODUCTS_LIST } from '../data/constants'
import Separator from '../components/Separator'
import ProductItem from '../components/ProductItem'
import { useFocusEffect } from '@react-navigation/native'


type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>

const Home = ({ navigation }: HomeProps) => {

    // ---- one way -----
    // useEffect(() => {
    //     const unsubscribe = navigation.addListener('focus', () => {
    //         Alert.alert('Home Screen focused');
    //     });

    //     return unsubscribe;
    // }, [navigation])

    // useEffect(() => {
    //     const unsubscribe = navigation.addListener('blur', () => {
    //         Alert.alert('Home Screen blurred');
    //     });

    //     return unsubscribe;
    // }, [navigation]);


    // ---- other way -----
    // useFocusEffect(
    //     React.useCallback(() => {
    //         // Do something when the screen is focused
    //         Alert.alert('Home Screen focus effect');

    //         return () => {
    //             // Do something when the screen is unfocused
    //             // Useful for cleanup functions
    //             Alert.alert('Home Screen focus effect cleanup');
    //         };
    //     }, [])
    // );

    

    return (
        <View style={styles.container}>
            <FlatList
                data={PRODUCTS_LIST}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={Separator}
                renderItem={({ item }) => (
                    <Pressable
                        style={({ pressed }) => [
                            styles.card,
                            pressed ? styles.cardPressed : null
                        ]}
                        onPress={() => navigation.navigate("Details", {
                            product: item
                        })}
                    >
                        <ProductItem product={item} />
                    </Pressable>
                )}
            />
        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    card: {
        flex: 1,
    },
    cardPressed: {
        backgroundColor: '#bababa72'
    }
})