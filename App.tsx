import React, { useState } from 'react'
import { TextInput, View, StyleSheet, Button, Text } from 'react-native'


function App() {

  const [text, setText] = useState('')
  const isTextPresent = text.length > 0


  const textHandler = (e: any) => {
    setText(e)
  }

  const clearText = () => {
    setText('')
  }

  return (
    <>
      <View style={styles.container}>
        <TextInput value={text} onChangeText={textHandler} style={styles.mainInput} />
          <Text style={styles.countStyles}>
             {text.length > 20 ? <Text style={styles.maxLength}>Text length Exeeded: ( {text.length} )</Text>  : `Character: ${text.length}`}
          </Text>
        <Button disabled={isTextPresent ? false : true} onPress={clearText} title='Clear' />
      </View>
    </>
  )
}

export default App


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center'
  },

  mainInput: {
    width: '80%',
    borderWidth: 1,
    borderColor: 'gray',
    marginBottom: 20,
    color: 'white'
  },

  countStyles: {
    color: 'white',
    marginBottom: 20,
    fontWeight: '800',
    fontSize: 20
  },

  maxLength: {
    color: 'red'
  }
})