
import Ionicons from "@react-native-vector-icons/ionicons"
import ionicGlyphmap from "../../../../node_modules/@react-native-vector-icons/ionicons/glyphmaps/Ionicons.json"
import { View, StyleProp, ViewStyle, StyleSheet, Pressable } from "react-native"

interface FABProps {
    iconName : keyof typeof ionicGlyphmap
    onPress : () => void
    style? : StyleProp<ViewStyle>
}

export const FAB = ({ iconName, onPress, style } : FABProps) => {
  return (
    <View style={[styles.btn, style]}>
        <Pressable onPress={onPress}>
            <Ionicons
                name={iconName}
                size={30}
                color={'white'}
            />
        </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
    btn: {
        zIndex: 1,
        position: 'absolute',
        height: 50,
        width: 50,
        borderRadius: 30,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
        shadowOpacity: 0.3,
        shadowOffset: {
            height: 0.27,
            width: 4.5
        },
        elevation: 5
    }
})