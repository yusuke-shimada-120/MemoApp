import { TouchableOpacity, Text, StyleSheet } from "react-native"
import { signOut } from "firebase/auth"
import { auth } from "../config"
import { router } from "expo-router"

const handlepress = () => {
    signOut(auth)
    .then(() => {
        router.replace('/auth/log_in')
    })
    .catch(() => {
        alert('ログアウトに失敗しました')
    })
}

const LogOutButton = () => {
  return (
    <TouchableOpacity onPress={handlepress}>
      <Text style={style.text}>ログアウト</Text>
    </TouchableOpacity>
  )
}

const style = StyleSheet.create({
    text: {
        fontSize: 12,
        lineHeight: 24,
        color: '#fff'
    }
})

export default LogOutButton
