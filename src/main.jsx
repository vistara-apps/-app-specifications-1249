import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import { AbstractWalletProvider } from '@abstract-foundation/agw-react'
import { config } from './config/wagmi'
import App from './App.jsx'
import './index.css'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <AbstractWalletProvider>
          <App />
        </AbstractWalletProvider>
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>,
)