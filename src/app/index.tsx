import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Stack } from 'expo-router';

export default function WelcomeScreen() {
  const router = useRouter(); // Herramienta para navegar entre pantallas

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="dark" />
           
      {/* Aquí iría un logo o imagen. Dejé un espacio por si luego quieres poner una */}
      <View style={styles.imageContainer}>
        <Text style={{ fontSize: 80 }}>🚀</Text> 
      </View>

      <Text style={styles.title}>Bienvenido a Mi App</Text>
      <Text style={styles.subtitle}>
        La mejor aplicación para gestionar tus tareas y proyectos de forma sencilla.
      </Text>

      <View style={styles.buttonContainer}>
        {/* Botón para ir a Iniciar Sesión */}
        <TouchableOpacity 
          style={styles.primaryButton} 
          onPress={() => router.push('/login')} // Navega a la ruta /login
        >
          <Text style={styles.primaryButtonText}>Iniciar Sesión</Text>
        </TouchableOpacity>

        {/* Botón para ir a Registrarse */}
        <TouchableOpacity 
          style={styles.secondaryButton} 
          onPress={() => router.push('/register')} // Navega a la ruta /register
        >
          <Text style={styles.secondaryButtonText}>Crear una cuenta</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Aquí definimos los estilos (es como el CSS, pero en objetos de JavaScript)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  imageContainer: {
    marginBottom: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 48,
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
    gap: 16, // Espacio entre los botones
  },
  primaryButton: {
    backgroundColor: '#3b82f6', // Azul bonito
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#3b82f6',
  },
  secondaryButtonText: {
    color: '#3b82f6',
    fontSize: 16,
    fontWeight: '600',
  },
});
