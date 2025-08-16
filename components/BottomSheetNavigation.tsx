import { View } from 'react-native';
import BackButton from './ui/BackButton';
import CancelButton from './ui/CancelButton';

export default function BottomSheetNavigation(props: {
  hideCancel?: boolean;
  hideBack?: boolean;
  className?: string;
  onPressBack?: () => void;
  onPressCancel?: () => void;
}) {
  return (
    <View className={`flex-row justify-between items-center ${props.className}`}>
      {props.hideBack && <View />}
      {!props.hideBack && <BackButton onPress={props.onPressBack} />}
      {!props.hideCancel && <CancelButton onPress={props.onPressCancel} />}
      {props.hideCancel && <View />}
    </View>
  );
}
