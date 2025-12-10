import { Button } from 'react-native';

export default function MyButton() {

    const handlePress = () => {
        alert('login bem sucedido!');
    }

    return (
        <Button title="CONFIRMAR" color={'red'} 
            onPress={handlePress} />
    );
}  