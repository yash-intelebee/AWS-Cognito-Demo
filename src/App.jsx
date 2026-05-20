import { useAuth } from "react-oidc-context";
import { useState, useEffect } from "react";
function App() {
  const auth = useAuth();
  const [secret, setSecret] = useState(null)

  useEffect(() => {
    if (auth.isAuthenticated && auth.user?.id_token) {
      fetch('https://tahs2pfiyg.execute-api.eu-north-1.amazonaws.com/dev/secretAPI', {
        headers: {
          Authorization: `Bearer ${auth.user.id_token}`,
        },
      }).then((response) => response.json()).then((data) => setSecret(data)).catch((error) => console.log(error))
    }
  }, [auth.isAuthenticated, auth.user?.id_token])

  const signOutRedirect = () => {
    const clientId = "1k7pidee77i6839jtusmuf7jc6";
    const logoutUri = "https://localhost:5173/sign-out";
    const cognitoDomain = "https://eu-north-1zvjbgigrr.auth.eu-north-1.amazoncognito.com";
    window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`;
  };

  if (auth.isLoading) {
    return <div>Loading...</div>;
  }

  if (auth.error) {
    return <div>Encountering error... {auth.error.message}</div>;
  }

  if (auth.isAuthenticated) {
    return (
      <div>
        <pre> Hello: {auth.user?.profile.email} </pre>
        <pre> ID Token: {auth.user?.id_token} </pre>
        <pre> Access Token: {auth.user?.access_token} </pre>
        <pre> Refresh Token: {auth.user?.refresh_token} </pre>

        <button onClick={() => auth.removeUser()}>Sign out</button>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => auth.signinRedirect()}>Sign in</button>
      <button onClick={() => signOutRedirect()}>Sign out</button>
    </div>
  );
}

export default App;