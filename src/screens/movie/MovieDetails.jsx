import { lazy, Suspense, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { MOVIES } from '../home/movies.data'
import styles from './MovieDetails.module.scss'

const LazyMovieComments = lazy(() => import('./MovieComments'))

const MovieDetails = () => {
	const { id } = useParams()
	const movie = useMemo(() => {
		return MOVIES.find(movie => movie.trailerYouTubeId === id)
	}, [id])

	if (!movie) return <p>Movie not found</p>

	return (
		<div className={styles.details}>
			<img src={movie.image} alt='Movie poster' className={styles.poster} />
			<p className={styles.movieId}>Карточка фильма #{id}</p>
			<h1 className={styles.title}>{movie.name}</h1>
			<h2 className={styles.subTitle}>{movie.genre}</h2>

			<div className={styles.commentsWrapper}>
				<Suspense fallback={<div>Loading comments...</div>}>
					<LazyMovieComments />
				</Suspense>
			</div>
		</div>
	)
}

export default MovieDetails
