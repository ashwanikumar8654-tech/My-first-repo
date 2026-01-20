import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ProvideContext from './Context/ProvideContext.jsx'
import { Provider } from 'react-redux'
import store from './Redux/Store.js'
import { Auth0Provider } from '@auth0/auth0-react'

createRoot(document.getElementById('root')).render(
  // <ProvideContext >
  <Provider store={store}>
    <BrowserRouter>
      <StrictMode>
        <Auth0Provider
          domain="dev-dmq811j5fnfjhh7m.us.auth0.com"
          clientId="ptmxDJ5KswShm6y6GZSRJAXzH6A2389s"
          authorizationParams={{ redirect_uri: window.location.origin }}
        >
          <App />
        </Auth0Provider>
      </StrictMode>
    </BrowserRouter>
  </Provider>
  // </ProvideContext>
)
