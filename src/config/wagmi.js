import { createConfig, http } from 'wagmi'
import { abstractTestnet } from 'wagmi/chains'

export const config = createConfig({
  chains: [abstractTestnet],
  transports: {
    [abstractTestnet.id]: http('https://api.abs.xyz/v1'),
  },
})

export { abstractTestnet }