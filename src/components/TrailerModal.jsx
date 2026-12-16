import Modal from './Modal'
import { gameConfig } from '../config/gameConfig'

export default function TrailerModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="trailer-modal-title" wide bare>
      <h2 id="trailer-modal-title" className="sr-only">{gameConfig.gameTitle} trailer</h2>
      <div className="pt-14 sm:pt-0">
        <video
          className="aspect-video w-full bg-black"
          src={gameConfig.trailerUrl}
          poster={gameConfig.trailerPoster}
          controls
          autoPlay
          playsInline
          preload="metadata"
        >
          Your browser cannot play this video.
        </video>
      </div>
    </Modal>
  )
}
