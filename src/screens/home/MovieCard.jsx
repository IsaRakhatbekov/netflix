import { memo, useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import Modal from '../../components/ui/Modal/Modal'
import FavoriteButton from './FavoriteButton'
import styles from './MovieCard.module.scss'

const MovieCard = ({ image, rating, trailerYouTubeId }) => {
	const [isOpenTrailer, setIsOpenTrailer] = useState(false)

	const openTrailer = useCallback(() => {
		setIsOpenTrailer(true)
	})
	return (
		<div className={styles.movieCard}>
			{isOpenTrailer && (
				<Modal
					onClose={() => {
						setIsOpenTrailer(false)
					}}
				>
					<iframe
						width='315'
						height='210'
						src={`https://www.youtube.com/embed/${trailerYouTubeId}?&amp;controls=0`}
						title='YouTube video player'
						frameBorder='0'
						allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
						referrerPolicy='strict-origin-when-cross-origin'
						allowFullScreen
					/>
				</Modal>
			)}

			<div className={styles.imgWrapper}>
				<img src={image} alt='#' />
			</div>
			<div>IMDb rating: {rating}</div>
			<div className={styles.btnWrapper}>
				<FavoriteButton />
				<button className={styles.btn} onClick={openTrailer}>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='48'
						height='48'
						viewBox='0 0 48 48'
						fill='none'
					>
						<circle cx='24' cy='24' r='23' stroke='#ccc' strokeWidth='2' />
						<polygon points='19,16 34,24 19,32' fill='#ccc' />
					</svg>
				</button>
				<Link to={`/movie/${trailerYouTubeId}`}>DETAILS</Link>
			</div>
		</div>
	)
}

export default memo(MovieCard)
