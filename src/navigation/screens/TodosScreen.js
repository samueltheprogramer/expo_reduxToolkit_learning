import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, toggleTodo, removeTodo, selectTodos } from '../../redux/todos/todosSlice';

export default function TodosScreen() {
    const dispatch = useDispatch();
    const todos = useSelector(selectTodos);
    const [text, setText] = useState('');

    const submitAdd = () => {
        const trimmed = text.trim();
        if (!trimmed) return;
        dispatch(addTodo(trimmed));
        setText('');
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity activeOpacity={1} onPress={() => dispatch(toggleTodo(item.id))}   style={{ padding: 12, borderBottomWidth: 1, borderColor: '#eee', flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            {/* Toggle complete */}
            <TouchableOpacity
               // onPress={() => dispatch(toggleTodo(item.id))}
                style={{
                    width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#333',
                    alignItems: 'center', justifyContent: 'center',
                    backgroundColor: item.completed ? '#333' : 'transparent'
                }}
            >
                {item.completed ? <Text style={{ color: 'white' }}>✓</Text> : null}
            </TouchableOpacity>

            {/* Text */}
            <Text style={{
                flex: 1, fontSize: 16,
                textDecorationLine: item.completed ? 'line-through' : 'none',
                color: item.completed ? '#999' : '#111'
            }}>
                {item.text}
            </Text>

            {/* Delete */}
            <Button title="Del" onPress={() => dispatch(removeTodo(item.id))} />
        </TouchableOpacity>
    );

    return (
        <View style={{ flex: 1, paddingTop: 60 }}>
            <Text style={{ textAlign: 'center', fontSize: 24, marginBottom: 12 }}>Todos</Text>

            {/* Add */}
            <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16, marginBottom: 12 }}>
                <TextInput
                    placeholder="Add todo..."
                    value={text}
                    onChangeText={setText}
                    onSubmitEditing={submitAdd}
                    placeholderTextColor={'#999'}
                    style={{ flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10,}}
                />
                <Button title="Add" onPress={submitAdd} />
            </View>

            {/* List */}
            <FlatList
                data={todos.items}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 24 }}
            />
        </View>
    );
}
