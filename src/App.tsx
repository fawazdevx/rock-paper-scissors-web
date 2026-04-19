import { config } from './config';
import { LayoutStandalone } from './components/LayoutStandalone';
import { useWallet } from './hooks/useWallet';
import { RockPaperScissorsGame } from './games/rock-paper-scissors/RockPaperScissorsGame';

const GAME_ID = 'rock-paper-scissors';
const GAME_TITLE = import.meta.env.VITE_GAME_TITLE || 'Rock Paper Scissors';
const GAME_TAGLINE = import.meta.env.VITE_GAME_TAGLINE || 'On-chain game on Stellar';

export default function App() {
  const { publicKey, isConnected, isConnecting, error, connect, isWalletAvailable } = useWallet();
  const userAddress = publicKey ?? '';
  const contractId = config.contractIds[GAME_ID] || '';
  const hasContract = contractId && contractId !== 'YOUR_CONTRACT_ID';

  return (
    <LayoutStandalone title={GAME_TITLE} subtitle={GAME_TAGLINE}>
      {!hasContract ? (
        <div className="card">
          <h3 className="gradient-text">Contract Not Configured</h3>
          <p style={{ color: 'var(--color-ink-muted)', marginTop: '1rem' }}>
            Set the contract ID in <code>public/game-studio-config.js</code> (recommended) or in
            <code>VITE_ROCK_PAPER_SCISSORS_CONTRACT_ID</code>.
          </p>
        </div>
      ) : !isConnected ? (
        <div className="card">
          <h3 className="gradient-text">Connect Wallet</h3>
          <p style={{ color: 'var(--color-ink-muted)', marginTop: '0.75rem' }}>
            Connect your wallet to start playing.
          </p>
          {error && <div className="notice error" style={{ marginTop: '1rem' }}>{error}</div>}
          <div style={{ marginTop: '1.25rem' }}>
            <button
              onClick={() => connect().catch(() => undefined)}
              disabled={!isWalletAvailable || isConnecting}
            >
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </button>
          </div>
        </div>
      ) : (
        <RockPaperScissorsGame
          userAddress={userAddress}
          currentEpoch={1}
          availablePoints={1000000000n}
          onStandingsRefresh={() => {}}
          onGameComplete={() => {}}
        />
      )}
    </LayoutStandalone>
  );
}
