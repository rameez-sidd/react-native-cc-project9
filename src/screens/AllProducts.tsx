import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const AllProducts = () => {
  return (
    <View style={styles.container}>
      <Text>AllProducts</Text>
    </View>
  )
}

export default AllProducts

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    }
})