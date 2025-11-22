import React, { useState } from 'react'
import { View, TextInput, StyleSheet, KeyboardAvoidingView, Alert, Platform } from 'react-native'
import CircleButton from '../../components/CircleButton'
import Icon from '../../components/icon'

const Create = () => {
  const [text, setText] = useState('')

  const handlePress = async () => {
    if (!text.trim()) {
      Alert.alert('エラー', 'メモが空です')
      return
    }

    try {
      // Firestore を完全に無視してダミー動作だけする
      console.log('Dummy save:', text)

      setText('') // 入力クリア
      Alert.alert('完了', 'メモ（ダミー）を保存しました')
    } catch (error) {
      console.error('Unexpected error:', error)
      Alert.alert('エラー', '予期せぬエラーが発生しました')
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.inputContainer}>
        <TextInput
          multiline
          value={text}
          onChangeText={setText}
          style={styles.input}
          placeholder="Write your memo here..."
        />
      </View>

      <CircleButton onPress={handlePress}>
        <Icon name="check" size={40} color="#fff" />
      </CircleButton>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  inputContainer: {
    flex: 1,
    paddingVertical: 32,
    paddingHorizontal: 27
  },
  input: {
    flex: 1,
    textAlignVertical: 'top',
    fontSize: 16,
    lineHeight: 24
  }
})

export default Create
