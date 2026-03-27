import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./src/screens/Home/index.js";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
        name='screens'
        component={Home}
        options={{
          title:'Página inicial'
        }}
        />

        {/* <Stack.Screen
        name='screens'
        component={Produtos}
        
        />

        <Stack.Screen
        name='screens'
        component={Contato}
        
        />
        */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
