import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function BookFormScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [genre, setGenre] = useState('');

  const handleSubmit = () => {
    navigation.navigate('Confirmation', { title, author, isbn, publishedDate, genre });
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Title" value={title} onChangeText={setTitle} style={styles.input} />
      <TextInput placeholder="Author" value={author} onChangeText={setAuthor} style={styles.input} />
      <TextInput placeholder="ISBN" value={isbn} onChangeText={setIsbn} style={styles.input} />
      <TextInput placeholder="Published Date" value={publishedDate} onChangeText={setPublishedDate} style={styles.input} />
      <TextInput placeholder="Genre" value={genre} onChangeText={setGenre} style={styles.input} />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  input: { borderWidth: 1, marginBottom: 10, padding: 10 },
});