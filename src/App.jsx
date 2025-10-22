import { useState } from 'react'
import MovieCard from './MovieCard'

function App() {
	const [count, setCount] = useState(0)

	return (
		<>
			<MovieCard r ating={8.8} image='/test.png' />
		</>
	)
}

export default App
