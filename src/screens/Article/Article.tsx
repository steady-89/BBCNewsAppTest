import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Article'>;

const ArticleScreen = ({ route }: Props) => {
  const { url, title } = route.params;

  return (
    <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
      <WebView source={{ uri: url }} accessibilityLabel={`Article: ${title}`} />
    </SafeAreaView>
  );
};

export default ArticleScreen;
