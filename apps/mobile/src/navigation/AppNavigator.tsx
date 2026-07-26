import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import LoginScreen from '../screens/Auth/LoginScreen';
import RecipeListScreen from '../screens/Recipe/RecipeListScreen';
import RecipeDetailScreen from '../screens/Recipe/RecipeDetailScreen';
import HomeBarScreen from '../screens/HomeBar/HomeBarScreen';
import AddItemScreen from '../screens/HomeBar/AddItemScreen';
import MakeableScreen from '../screens/Makeable/MakeableScreen';
import RecommendScreen from '../screens/Recommend/RecommendScreen';
import MakingScreen from '../screens/Making/MakingScreen';
import MakeRecordScreen from '../screens/Record/MakeRecordScreen';
import ArchiveScreen from '../screens/Record/ArchiveScreen';

export type RootStackParamList = {
  Login: undefined;
  Main: undefined;
  RecipeDetail: { id: string };
  AddItem: undefined;
  Making: { id: string; name: string };
  MakeRecord: { recipeId: string; recipeName: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1A1A2E' },
        headerTintColor: '#FFFFFF',
        tabBarStyle: {
          backgroundColor: '#1A1A2E',
          borderTopColor: '#2A2A3E',
          paddingBottom: 6,
          paddingTop: 6,
          height: 60,
        },
        tabBarActiveTintColor: '#E94560',
        tabBarInactiveTintColor: '#8A8A9A',
      }}
    >
      <Tab.Screen
        name="Recipes"
        component={RecipeListScreen}
        options={{
          title: '配方',
          headerTitle: 'Mixer',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>🍸</Text>,
        }}
      />
      <Tab.Screen
        name="Makeable"
        component={MakeableScreen}
        options={{
          title: '可做',
          headerTitle: '可做酒单',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>✅</Text>,
        }}
      />
      <Tab.Screen
        name="Recommend"
        component={RecommendScreen}
        options={{
          title: '推荐',
          headerTitle: '智能推荐',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>✨</Text>,
        }}
      />
      <Tab.Screen
        name="HomeBar"
        component={HomeBarScreen}
        options={{
          title: '酒柜',
          headerTitle: '我的酒柜',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>🍾</Text>,
        }}
      />
      <Tab.Screen
        name="Archive"
        component={ArchiveScreen}
        options={{
          title: '档案',
          headerTitle: '我的档案',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>📋</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1A1A2E' },
          headerTintColor: '#FFFFFF',
          contentStyle: { backgroundColor: '#0F0F23' },
        }}
      >
        {isAuthenticated ? (
          <>
            <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
            <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} options={{ title: '配方详情' }} />
            <Stack.Screen name="AddItem" component={AddItemScreen} options={{ title: '添加酒品', presentation: 'modal' }} />
            <Stack.Screen name="Making" component={MakingScreen} options={({ route }: any) => ({ title: route.params?.name || '制作中' })} />
            <Stack.Screen name="MakeRecord" component={MakeRecordScreen} options={{ title: '记录制作', presentation: 'modal' }} />
          </>
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
