import { useMemo, useState } from 'react'
import { useDebounce } from '../../hooks/useDebounce'
import { useTheme } from '../../hooks/useTheme'
import styles from './App.module.scss'
import MovieCard from './MovieCard.jsx'
import { MOVIES } from './movies.data.js'

function App() {
	const { theme, toggleTheme } = useTheme()
	const [searchTerm, setSearchTerm] = useState('')
	const debouncedSearch = useDebounce(searchTerm, 400)

	const movies = useMemo(() => {
		console.log('cnaged')
		return MOVIES.filter(movie =>
			movie.name.toLowerCase().includes(debouncedSearch.toLowerCase())
		)
	}, [debouncedSearch])

	return (
		<div className={styles.App}>
			<header className={styles.header}>
				<input
					type='search'
					value={searchTerm}
					onChange={e => {
						setSearchTerm(e.target.value)
					}}
					className={styles.searchInput}
				/>
				<button onClick={toggleTheme}>
					{theme === 'dark' ? 'light' : 'dark'}
				</button>
			</header>
			<main className={styles.main}>
				{movies.length ? (
					movies.map(movie => (
						<MovieCard
							key={movie.name}
							image={movie.image}
							rating={movie.rating}
							trailerYouTubeId={movie.trailerYouTubeId}
						/>
					))
				) : (
					<p>Movies not found</p>
				)}
			</main>
		</div>
	)
}

export default App
