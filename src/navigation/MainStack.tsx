// import { createStackNavigator } from '@react-navigation/stack';
// import React from 'react';
// import AddUser from '../screens/AddUser';
// import HomeScreen from '../screens/HomeScreen';

// const Stack = createStackNavigator();

// const MainStack = () => (
//     <Stack.Navigator screenOptions={{headerShown: false}}>
//       <Stack.Screen name="HomeScreen" component={HomeScreen}  />
//       <Stack.Screen name="AddUser" component={AddUser} />
//     </Stack.Navigator>
//   );

//   export default MainStack;


import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
// import AddUser from '../screens/AddUser';
// import HomeScreen from '../screens/HomeScreen';
import Carts from '../screens/Carts';
import CourseDetails from '../screens/CourseDetails';
import Courses from '../screens/Courses';
import Login from '../screens/Login';
import MyCourses from '../screens/MyCourses';
import Signup from '../screens/Signup';



const Stack = createStackNavigator();

const MainStack = () => (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {/* <Stack.Screen name="HomeScreen" component={HomeScreen}  />
      <Stack.Screen name="AddUser" component={AddUser} /> */}
      <Stack.Screen name="Courses" component={Courses} />
      <Stack.Screen name="CourseDetails" component={CourseDetails} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="Carts" component={Carts} />
      <Stack.Screen name="MyCourses" component={MyCourses} />
      
    
    </Stack.Navigator>
  );

export default MainStack;
