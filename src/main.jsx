import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from "react-oidc-context";

const cognitoAuthConfig = {
  authority: "https://cognito-idp.eu-north-1.amazonaws.com/eu-north-1_ZvJbGIGrr",
  client_id: "1k7pidee77i6839jtusmuf7jc6",
  redirect_uri: "http://localhost:5173/",
  response_type: "code",
  scope: "aws.cognito.signin.user.admin email openid phone",
};


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider {...cognitoAuthConfig}>
      <App />
    </AuthProvider>
  </StrictMode>,
)
