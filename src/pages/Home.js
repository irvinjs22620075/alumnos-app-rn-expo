import { StyleSheet, View } from 'react-native';
import MyComponent from '../components/Indicador';
import { Appbar, DefaultTheme, PaperProvider, Surface } from 'react-native-paper';
import { Card, Text, Icon, MD3Colors } from 'react-native-paper';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


const theme ={
colors:{
    ...DefaultTheme.colors,
    primary:'#678fbaff',
    accent:'#ea3b3bff',
    background: '#f5f5f5',
    surface: '#fff',
    text:'#000',
    }
}
export default function Home() {
    return (
        <SafeAreaProvider>
            <PaperProvider theme={theme}>
                <SafeAreaView style={{backgroundColor:theme.colors.background, flex:1}}>
                    <Appbar.Header>
                        <Appbar.Content title='Interfaz'/>
                        
                    </Appbar.Header>
                </SafeAreaView>
            </PaperProvider>
        </SafeAreaProvider>
    );
}
