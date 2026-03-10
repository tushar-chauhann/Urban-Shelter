import {
    useFonts,
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
} from '@expo-google-fonts/poppins';
import {
    LibreBaskerville_400Regular,
    LibreBaskerville_700Bold,
} from '@expo-google-fonts/libre-baskerville';

export const useAppFonts = () => {
    const [fontsLoaded] = useFonts({
        Poppins_400Regular,
        Poppins_500Medium,
        Poppins_600SemiBold,
        Poppins_700Bold,
        LibreBaskerville_400Regular,
        LibreBaskerville_700Bold,
    });


    return fontsLoaded;
};
