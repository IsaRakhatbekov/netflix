import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import styles from './Modal.module.scss'

const Modal = ({ children, onClose }) => {
	useEffect(() => {
		const handleEsc = e => {
			if (e.key === 'Escape') onClose()
		}

		window.addEventListener('keydown', handleEsc)

		return () => window.removeEventListener('keydown', handleEsc)
	}, [onClose])

	return createPortal(
		<div className={styles.wrapper}>
			<div className={styles.inner}>
				<button
					className={styles.closeBtn}
					onClick={() => {
						onClose()
					}}
				>
					X
				</button>
				{children}
			</div>
		</div>,
		document.body
	)
}

export default Modal
