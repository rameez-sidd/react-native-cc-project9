import React from 'react'

// Navigation
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

// Screens
import Home from './screens/Home'
import Details from './screens/Details'
import { Product } from '.'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import AllProducts from './screens/AllProducts'

export type RootStackParamList = {
    Home: undefined;
    AllProducts: undefined,
    Details: { product: Product }
};

const Stack = createNativeStackNavigator<RootStackParamList>()
const Tab = createBottomTabNavigator<RootStackParamList>();

function HomeTabs() {
    return (
        <Tab.Navigator>
            <Tab.Screen
                name="Home"
                component={Home}
                options={{
                    title: "Trending Products"
                }}
            />
            <Tab.Screen
                name="AllProducts"
                component={AllProducts}
                options={{
                    title: "All Products"
                }}
            />
        </Tab.Navigator>
    );
}

const App = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName='Home'>
                <Stack.Screen
                    name='Home'
                    component={HomeTabs}
                    options={{
                        headerShown: false
                    }}
                />


                {/* ---- Normal Screen without nesting ----
                <Stack.Screen
                    name='Home'
                    component={Home}
                    options={{
                        title: "Trending Products"
                    }}
                /> */}

                <Stack.Screen
                    name='Details'
                    component={Details}
                    options={{
                        title: "Product Details"
                    }}

                // ---- dynamic title ----
                // options={({ route }) => ({
                //     title: route.params.product.name,
                // })}
                />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default App
