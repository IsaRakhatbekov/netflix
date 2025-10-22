import { COMMENTS } from './comments.data'
import styles from './MovieComments.module.scss'

const MovieComments = () => {
	return (
		<div className={styles.comments}>
			<h2 className={styles.title}>Comments</h2>
			<ul className={styles.list}>
				{COMMENTS.map(comment => (
					<li key={comment.id} className={styles.item}>
						<p className={styles.name}>{comment.name}</p>
						<p className={styles.text}>{comment.text}</p>
					</li>
				))}
			</ul>
		</div>
	)
}

export default MovieComments
