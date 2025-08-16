import EyeClosedIcon from '@/components/icons/EyeClosed';
import { Ionicons } from '@expo/vector-icons';

export const EyeIcon = () => {
  return <Ionicons name="eye-outline" size={24} color="gray" />;
};

export const EyeOffIcon = () => {
  return <EyeClosedIcon />;
};
