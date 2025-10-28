import { View, Text, TouchableOpacity, Keyboard } from 'react-native';
import { useState } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { styles } from './styles';
import { Checkbox } from 'expo-checkbox';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type TaskType = {
    id: number;
    title: string;
    done: boolean;
}
export const ListaAFazer = ({ AFazer, deletarAFazer, feitoAFazer }: { AFazer: TaskType, deletarAFazer: (id: number) => void, feitoAFazer: (id: number) => void }) => {
    return (
        <View style={styles.card}>
            <Checkbox
                value={AFazer.done}
                onValueChange={() => { feitoAFazer(AFazer.id) }}
                color={AFazer.done ? 'purple' : undefined}
            />
            <Text style={[styles.cardTextList, AFazer.done && { textDecorationLine: "line-through" }]}>{AFazer.title}</Text>
            <View style={styles.cardIcons}>
                <TouchableOpacity
                    onPress={() => {
                        deletarAFazer(AFazer.id);
                        alert('Deletado ' + AFazer.title);
                    }} >
                    <MaterialIcons name="delete-outline" size={30} color="black" />
                </TouchableOpacity>
            </View>
        </View >
    );
}