import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import AppRoutes from "./routes/AppRoutes";
import { Toaster } from 'sonner';
import Authprovider from './contextStore/AuthProvider';

const queryClient = new QueryClient()

function App() {
  return (
    <>
      <Toaster position="top-center" richColors={true} />
      <QueryClientProvider client={queryClient}>
        <Authprovider>
          <AppRoutes />
        </Authprovider>
      </QueryClientProvider>
    </>
  );
}

export default App;

