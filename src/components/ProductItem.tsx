import { Image, StyleSheet, Text, View } from 'react-native'
import React, { PropsWithChildren } from 'react'
import { Product } from '..'

type ProductProps = PropsWithChildren<{
    product: Product
}>

const ProductItem = ({ product }: ProductProps) => {
    return (
        <View style={styles.container}>
            <Image
                source={{ uri: product.imageUrl }}
                style={styles.image}
            />

            <View style={styles.detailContainer}>
                <Text numberOfLines={2} ellipsizeMode='tail' style={styles.name}>{product.name}</Text>

                <View style={[styles.rowContainer, styles.ratingContainer]}>
                    <View style={styles.rating}>
                        <Text style={styles.ratingText}>{product.rating} ★</Text>
                        <Text style={styles.ratingCount}>({product.ratingCount.toLocaleString()})</Text>
                    </View>
                </View>
                <View style={[styles.rowContainer]}>
                    <Text style={styles.discountPrice}>₹ {product.discountPrice.toLocaleString()}</Text>
                    <Text style={styles.originalPrice}>₹ {product.originalPrice.toLocaleString()}</Text>
                </View>
                <Text style={styles.offerPercentage}>%{product.offerPercentage} off</Text>
            </View>
        </View>
    )
}

export default ProductItem

const styles = StyleSheet.create({
    container: {
        paddingVertical: 20,    
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailContainer: {
        flex: 1,
    },
    rowContainer: {
        flexDirection: 'row',
    },
    image: {
        width: 90,
        height: 130,
        resizeMode: 'contain',
        marginRight: 12,
    },
    name: {
        marginBottom: 4,
        fontSize: 15,
        fontWeight: '600',
    
    },
    ratingContainer: {
        marginBottom: 8,
    },
    rating: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        justifyContent: 'center',
        backgroundColor: '#008c00',

        marginRight: 4,
    },
    ratingText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    ratingCount: {
        color: '#ffffff',
        fontSize: 11
    },
    originalPrice: {
        fontSize: 12,
        fontWeight: '600',
        color: 'rgba(0, 0, 0, 0.5)',
        textDecorationLine: 'line-through',
    },
    discountPrice: {
        fontSize: 18,
        marginRight: 4,
        fontWeight: '600',
        color: '#000000',
    },
    offerPercentage: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4bb550',
    },
})