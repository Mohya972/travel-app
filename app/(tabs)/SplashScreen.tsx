import { View } from 'react-native'

const SplashScreen = () => {
    return (
        <View className="flex-1">
            <Image source={require("@/assets/images/background.jpg")}
                className="absolute inset-0 w-full h-full object-cover"
            />
        </View>
    )
}

export default SplashScreen

