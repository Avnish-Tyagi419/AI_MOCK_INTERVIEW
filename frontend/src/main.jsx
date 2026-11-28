import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { GoogleOAuthProvider } from "@react-oauth/google"
import axios from "axios";
axios.defaults.baseURL = import.meta.env.VITE_API_URL || "http://localhost:8080";

createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId='361162894661-haf6i6253sngs8pb97t9bc0l3bif1q7m.apps.googleusercontent.com' >

    <App />
  </GoogleOAuthProvider>
)
