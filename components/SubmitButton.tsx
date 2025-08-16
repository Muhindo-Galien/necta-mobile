import { Text } from 'react-native';
import { Button } from './ui/button';

export default function SubmitButton(props: {
  onPress?: () => void;
  title: string;
  titleClassName?: string;
  buttonClassName?: string;
  disabled?: boolean;
}) {
  return (
    <Button
      className={`bg-shwaryBtn rounded-xl h-14 items-center ${props.buttonClassName} ${
        props.disabled ? 'opacity-50' : ''
      }`}
      onPress={props.onPress}
      disabled={props.disabled}>
      <Text className={`text-white font-Rubik-bold ${props.titleClassName}`}>{props.title}</Text>
    </Button>
  );
}
