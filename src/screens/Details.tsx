import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

// navigation
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import { RootStackParamList } from '../App'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useNavigation } from '@react-navigation/native'

type DetailsProps = NativeStackScreenProps<RootStackParamList, 'Details'>


const Details = ({ route }: DetailsProps) => {
    const navigation = useNavigation();
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(true);
    // ---- beforeRemove (EVENT) -----
    React.useEffect(
        () =>
            navigation.addListener('beforeRemove', (e) => {
                if (!hasUnsavedChanges) {
                    return;
                }

                // Prevent default behavior of leaving the screen
                e.preventDefault();

                // Prompt the user before leaving the screen
                Alert.alert(
                    'Discard changes?',
                    'You have unsaved changes. Are you sure to discard them and leave the screen?',
                    [
                        {
                            text: "Don't leave",
                            style: 'cancel',
                            onPress: () => {
                                // Do nothing
                            },
                        },
                        {
                            text: 'Discard',
                            style: 'destructive',
                            // If the user confirmed, then we dispatch the action we blocked earlier
                            // This will continue the action that had triggered the removal of the screen
                            onPress: () => navigation.dispatch(e.data.action),
                        },
                    ]
                );
            }),
        [navigation, hasUnsavedChanges]
    );


    const { product } = route.params
    return (
        <ScrollView style={styles.container}>
            <View>
                <Image style={styles.image} source={{ uri: product.imageUrl }} />
                <View>
                    <Text style={styles.name}>{product.name}</Text>

                    <View style={[styles.rowContainer, styles.ratingContainer]}>
                        <View style={styles.rating}>
                            <Text style={styles.ratingText}>{product.rating} ★</Text>
                        </View>
                        <Text style={styles.ratingCount}>
                            ({product.ratingCount.toLocaleString()})
                        </Text>
                    </View>

                    <View style={[styles.rowContainer, styles.priceContainer]}>
                        <Text style={styles.discountPrice}>
                            ₹{product.discountPrice.toLocaleString()}
                        </Text>
                        <Text style={styles.originalPrice}>
                            ₹{product.originalPrice.toLocaleString()}
                        </Text>
                        <Text style={styles.offerPercentage}>
                            %{product.offerPercentage} off
                        </Text>
                    </View>
                    <View style={styles.badge}>
                        {product.tags.map((tag, index) => (
                            <Text key={index} style={styles.tagBadge}>{tag}</Text>
                        ))}
                    </View>
                </View>
            </View>
        </ScrollView>

    )
}

export default Details

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 18,
        backgroundColor: '#FFFFFF',
    },
    image: {
        width: 250,
        height: 420,
        resizeMode: 'contain',
        alignSelf: 'center'
    },
    rowContainer: {
        flexDirection: 'row',
    },
    name: {
        marginBottom: 8,
        fontSize: 20,
        fontWeight: '600',
    },
    ratingContainer: {
        marginBottom: 12,
    },
    priceContainer: {
        marginBottom: 12,
    },
    rating: {
        marginRight: 4,
        borderRadius: 4,
        paddingHorizontal: 8,
        justifyContent: 'center',
        backgroundColor: '#008c00',
    },
    ratingText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    ratingCount: {
        fontSize: 14,
        color: '#777777',
        fontWeight: '600'
    },
    originalPrice: {
        fontSize: 14,
        fontWeight: '600',
        marginRight: 8,
        color: 'rgba(0, 0, 0, 0.5)',
        textDecorationLine: 'line-through',
    },
    discountPrice: {
        fontSize: 24,
        marginRight: 4,
        color: '#000000',
        fontWeight: '800',
    },
    offerPercentage: {
        fontSize: 15,
        fontWeight: '600',
        color: '#4bb550',
    },
    badge: {
        flexWrap: 'wrap',
        flexDirection: 'row',
        gap: 4,
    },
    tagBadge: {
        paddingVertical: 2,
        paddingHorizontal: 6,
        borderWidth: 1,
        borderRadius: 8,
        fontSize: 11,
        fontWeight: '600',
        borderColor: 'rgba(0, 0, 0, 0.5)',
        color: 'rgba(0, 0, 0, 0.8)',
    },
})